# Independent call scoring

The public demo serves its pages through GitHub Pages. The optional scoring service runs separately as a Cloudflare Worker with a D1 database. The application never accepts instructions, model settings or rubric overrides from a caller. No key belongs in the repository, HTML, client scripts or build output.

## Run the tests

From this directory with Node 24, run `node --test *.test.mjs`. The tests exercise real SQLite statements, concurrent reservations, UTC reset, invalid reports and service failures using a stubbed model. They do not make paid requests.

## Runtime

- The public origin is `https://yiliu-edu.github.io`. The browser sends an anonymous daily browser identifier and the client index, six replies and CRM note only after the learner clicks the feedback button.
- `GET /health` checks the database and reports whether both secrets are configured. It never calls the model. `POST /score` accepts JSON only from the portfolio origin, with a valid `X-P4-Visitor`. Origin checks support browser isolation. They do not authenticate visitors.
- Apply `0000_limits.sql` once to the Worker’s `DB` binding. Configure `OPENAI_API_KEY` and `P4_VISITOR_SALT` as runtime secrets. Keep the database attached across deployments. Never run two independent paid deployments against separate ledgers.
- The Worker uses the Responses API with storage disabled and no tools. OpenAI processes the fictional answers for the requested feedback. The database holds daily keyed digests, UTC dates and reserved or settled cost only. Cleanup removes entries older than 35 days after a successful assessment. Never log answers, IPs or credentials.
- `rubric.mjs` holds the case scripts, seven skill anchors and output checks. Keep the scripts and anchors aligned with `demos/ads-independent.js`. A suggestion needs a verbatim quote from the corresponding response. Manager ratings, evidence and attestation remain mandatory.

## Cost controls

A single conditional SQLite insert checks each limit before a model request. The ceilings are three submissions per daily browser identifier, 30 per site per day, and 2,000,000 USD microdollars ($2) per UTC calendar month for this service. Repeated identical work by the same visitor on the same day is blocked. Clearing local data may reset a browser ID. The daily site ceiling and monthly budget apply across all browsers.

For standard GPT-6 Luna text, the ledger allows $0.125 per million input tokens including cache writes and $0.50 per million output tokens. Each hold uses twice the conservative input byte estimate with framing allowance and the 2,048-token output maximum. Usage is rounded up to a whole microdollar. Failed or unmetered requests keep their full hold. There are no automatic retries. The service blocks new calls just before the UTC month rolls over. Review rates against [API pricing](https://developers.openai.com/api/docs/pricing) before changing deployment, model or service tier.

The cap covers this endpoint's model usage at those rates. It does not constrain unrelated API calls, taxes or hosting fees. When the next hold would exceed a limit or AI is offline, learners can continue with the manager review.
