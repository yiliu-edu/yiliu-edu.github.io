// Optional, anonymous requests only. Never send the learner's saved sprint or ratings.
window.AdsGrader = (() => {
  const origin = "https://first-pitch-p4-yiliu.palepangolin32.chatgpt.site";
  const options = {mode:"cors", credentials:"omit", cache:"no-store", referrerPolicy:"no-referrer", redirect:"error"};
  let current;
  function visitor() {
    const day = new Date().toISOString().slice(0,10);
    if(current?.day===day) return current.id;
    const key = "ads-feedback-visitor";
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if(value?.day===day && /^[0-9a-f]{32}$/.test(value.id)) return (current=value).id;
    } catch { /* storage is optional */ }
    const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,"0")).join("");
    current = {day,id};
    try { localStorage.setItem(key,JSON.stringify(current)); } catch { /* tab only */ }
    return id;
  }
  async function available() {
    try {
      const r = await fetch(origin+"/health",{...options,signal:AbortSignal.timeout(8000)});
      return r.ok && (await r.json()).active===true;
    } catch { return false; }
  }
  async function assess({client,replies,note}) {
    const r=await fetch(origin+"/score",{
      ...options,method:"POST",signal:AbortSignal.timeout(45000),
      headers:{"Content-Type":"application/json","X-P4-Visitor":visitor()},
      body:JSON.stringify({client,replies,note})
    });
    const data=await r.json();
    if(!r.ok) throw Object.assign(new Error("AI feedback unavailable"),{code:data?.code});
    return data;
  }
  return Object.freeze({available,assess});
})();
