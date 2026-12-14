import {scoreSchema,scoringPrompt,validateReport,validateSubmission} from "./rubric.mjs";

const ORIGIN = "https://yiliu-edu.github.io";
const MONTH_MAX = 2_000_000; // USD in millionths, no floating-point balances
const SITE_PER_DAY = 30, VISITOR_PER_DAY = 3;
const MODEL = "gpt-6-luna", OUTPUT_MAX = 2048;
const encoder = new TextEncoder();
const size = text => encoder.encode(text).length;

// Standard Luna text is $0.10/M input and $0.50/M output. Allow $0.125
// for every input token including possible cache writes. No tools or premium tiers.
// Round up even for cached inputs. Hold at double these rates before dispatch.
const cost = (input, output) => Math.ceil((input + 4 * output) / 8);
const MAX_BODY = 36 * 1024;
const FRAME_ALLOWANCE = 4096;
const apiURL = "https://api.openai.com/v1/responses";

function respond(status, payload) {
  return Response.json(payload, {status, headers:{
    "access-control-allow-origin": ORIGIN, "cache-control": "no-store",
    "x-content-type-options":"nosniff","vary":"Origin"
  }});
}
const problem = (code,status=503) => respond(status,{code});

async function bodyJson(request) {
  if (!request.body || Number(request.headers.get("content-length")) > MAX_BODY) throw Error();
  const reader = request.body.getReader(), buf = new Uint8Array(MAX_BODY);
  let used = 0;
  for (;;) {
    const {value,done} = await reader.read();
    if (done) break;
    if (used + value.length > MAX_BODY) { await reader.cancel(); throw Error(); }
    buf.set(value, used);
    used += value.length;
  }
  return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(buf.subarray(0,used)));
}
async function digestKey(secret) {
  const key = await crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return async text => {
    const bytes = await crypto.subtle.sign("HMAC",key,encoder.encode(text));
    return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,"0")).join("");
  };
}

// The limits and the reservation share one write statement on D1's primary.
// Hits, rejected calls and network errors never release another request's hold.
async function reserve(db, {day, visitor, id, hold}) {
  const month = day.slice(0,7);
  const write = await db.prepare(`INSERT INTO p4_calls (id,day,visitor,cost_usd_micro)
    SELECT ?1,?2,?3,?4 WHERE
      NOT EXISTS (SELECT 1 FROM p4_calls WHERE id=?1)
      AND (SELECT count(*) FROM p4_calls WHERE day=?2 AND visitor=?3) < ?5
      AND (SELECT count(*) FROM p4_calls WHERE day=?2) < ?6
      AND (SELECT coalesce(sum(cost_usd_micro),0) FROM p4_calls WHERE day>=?7 AND day<?8) + ?4 <= ?9`)
    .bind(id,day,visitor,hold,VISITOR_PER_DAY,SITE_PER_DAY,month+"-01",month+"-32",MONTH_MAX).run();
  if(write.success !== true) throw Error();
  if(write.meta?.changes === 1) return null;
  // This read is explanatory only. Never use its result to authorize spending.
  const row = await db.prepare(`SELECT coalesce(sum(cost_usd_micro),0) AS used
    FROM p4_calls WHERE day>=?1 AND day<?2`).bind(month+"-01",month+"-32").first();
  return Number(row?.used)+hold>MONTH_MAX ? "monthly" : "daily";
}

function modelRequest(call) {
  return JSON.stringify({
    model:MODEL,...scoringPrompt(call),
    reasoning:{effort:"none"},service_tier:"default",max_output_tokens:OUTPUT_MAX,store:false,
    text:{format:{type:"json_schema",name:"seller_feedback",strict:true,schema:scoreSchema}}
  });
}

async function grade(env,call,visitorId) {
  const payload = modelRequest(call);
  // One input token per UTF-8 byte is deliberately pessimistic. Count the
  // entire serialized body (including the schema), plus a framing allowance.
  const maxInput = size(payload)+FRAME_ALLOWANCE;
  const hold = 2*cost(maxInput,OUTPUT_MAX);
  const now = new Date(), day = now.toISOString().slice(0,10);
  const month = day.slice(0,7);
  // Keep a timed-out outbound call away from the next month's accounting period.
  if(new Date(+now+60000).toISOString().slice(0,7)!==month) return problem("busy");
  const hash = await digestKey(env.P4_VISITOR_SALT);
  // Browser ID is random. Keyed digests rotate daily. No transcripts in D1.
  const visitor = await hash("browser|"+day+"|"+visitorId);
  const id = await hash("work|"+visitor+"|"+JSON.stringify(call));
  const limit = await reserve(env.DB,{day,visitor,id,hold});
  if(limit) return problem(limit,429);
  const dispatch = new Date().toISOString();
  if(dispatch.slice(0,10)!==day || new Date(Date.now()+45000).toISOString().slice(0,7)!==month) return problem("busy");
  // Exactly one outbound, fixed-purpose call. If the network breaks or metering
  // is absent, keep the entire reservation. Never retry a potentially billed POST.
  const res = await fetch(apiURL,{
    method:"POST",headers:{authorization:"Bearer "+env.OPENAI_API_KEY,"content-type":"application/json"},
    body:payload,redirect:"error",signal:AbortSignal.timeout(35000)
  });
  if(!res.ok) return problem(res.status===429?"busy":"unavailable");
  const data = await res.json();
  const input = data.usage?.input_tokens, output = data.usage?.output_tokens;
  if(Number.isSafeInteger(input) && input>0 && input<=maxInput &&
      Number.isSafeInteger(output) && output>0 && output<=OUTPUT_MAX) {
    // An unsuccessful settlement is safe. Its original, larger hold stays in place.
    try {
      await env.DB.prepare("UPDATE p4_calls SET cost_usd_micro=?1 WHERE id=?2 AND cost_usd_micro=?3")
        .bind(cost(input,output),id,hold).run();
    } catch { /* fail closed on cost */ }
  }
  if(data.status!=="completed" || !Array.isArray(data.output)) return problem("unavailable");
  const chunks = data.output.filter(item=>item.type==="message" && item.role==="assistant")
    .flatMap(item=>item.content).filter(c=>c?.type==="output_text");
  if(chunks.length!==1 || typeof chunks[0].text!=="string") return problem("unavailable");
  return respond(200,validateReport(JSON.parse(chunks[0].text),call));
}

async function route(request,env,ctx) {
  const url = new URL(request.url);
  if(url.pathname==="/" && request.method==="GET") return new Response(
    "First Pitch · Optional scoring for fictional sales calls. Open the exercise at https://yiliu-edu.github.io/demos/ads-seller-onboarding.html?preview=independent#full",
    {headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});
  if(!["/health","/score"].includes(url.pathname) || url.search) return problem("invalid",404);
  const origin = request.headers.get("origin");
  if(origin!==ORIGIN && !(url.pathname==="/health" && !origin && request.method==="GET")) {
    return new Response(null,{status:403});
  }
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:{
    "access-control-allow-origin":ORIGIN,"access-control-allow-methods":"GET, POST, OPTIONS",
    "access-control-allow-headers":"Content-Type, X-P4-Visitor","access-control-max-age":"600","vary":"Origin"
  }});
  const active = !!(env.DB && env.OPENAI_API_KEY && env.P4_VISITOR_SALT);
  if(url.pathname==="/health" && request.method==="GET") {
    if(!env.DB) return problem("unavailable");
    await env.DB.prepare("SELECT id FROM p4_calls LIMIT 1").first();
    return respond(200,{active});
  }
  if(url.pathname!=="/score" || request.method!=="POST") return problem("invalid",405);
  if(!active) return problem("unavailable");
  if(request.headers.get("content-type")?.split(";")[0].trim().toLowerCase()!=="application/json") return problem("invalid",415);
  const visitor = request.headers.get("x-p4-visitor");
  if(!visitor || !/^[0-9a-f]{32}$/.test(visitor)) return problem("invalid",400);
  let call;
  try { call = validateSubmission(await bodyJson(request)); }
  catch { return problem("invalid",400); }
  const result = await grade(env,call,visitor);
  if(result.ok && ctx?.waitUntil) {
    const cutoff = new Date(Date.now()-35*86400000).toISOString().slice(0,10);
    ctx.waitUntil(env.DB.prepare("DELETE FROM p4_calls WHERE day < ?1").bind(cutoff).run().catch(()=>{}));
  }
  return result;
}

export default {
  async fetch(request,env,ctx) {
    try { return await route(request,env,ctx); }
    catch { return problem("unavailable"); }
  }
};
