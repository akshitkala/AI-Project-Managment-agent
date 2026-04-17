**ClientIQ**

Master Build Order

Solo Solo Build • 12 Hours • 3 Developers • v2.0

# Team Overview

| Person | Role | Owns | Critical Output |
| --- | --- | --- | --- |
| Person A | Full-Stack | Next.js UI (landing + dashboard + client detail), all API route stubs, Supabase integration glue | Working polished app end-to-end — the thing judges see and use |
| Person B | AI / Memory | Hindsight SDK wrapper, logging agent, chat agent, all LLM prompts | AI chat that answers accurately from memory — the core differentiator |
| Person C | Data / Systems | Supabase schema + migrations, health scorer, onboarding seed, README | Data foundation everything else runs on. README judges read. |

# Dependency Rules

*   Person C sets up Supabase schema in hour 1. Person A and B cannot write real data until this exists.
*   Person B owns lib/hindsight.ts and lib/agents/. Person A and C call these — never write their own Hindsight calls.
*   Person A defines all API route shapes in hour 1. Person B fills the handlers. Person A never waits for Person B's implementation to build UI — use mock data.
*   All three share one .env.local. Person C shares Supabase keys. Person B shares Hindsight + Groq keys. All by end of hour 1.
*   Hour 9 is mandatory all-hands integration. Do not skip.

# Parallel Timeline

| Hours | Person A — Full-Stack | Person B — AI / Memory | Person C — Data / Systems |
| --- | --- | --- | --- |
| Hr 1 | Scaffold Next.js with Tailwind + Framer Motion. Define ALL API route stubs with JSDoc types. Share with team. Install @supabase/ssr. | Set up Hindsight account. Get API keys. Build lib/hindsight.ts with writeMemory + queryForChat. Test round-trip. | Create Supabase project. Run schema SQL (clients + interactions + chat_messages + RLS). Share keys. Verify tables visible. |
| Hr 2 | SaaS landing page: Hero section with animated graphic, section labels, Electric Blue accent, Calistoga headlines. | Build logging agent v1 in lib/agents/logging.ts. Groq call → JSON extraction. Test with 10 varied notes. Fix until 100% clean. | Build lib/clients.ts and lib/interactions.ts CRUD wrappers. Test insert/query against live Supabase. |
| Hr 3 | Landing page: Features, How It Works, Pricing, CTA sections. /login page (auth form). | Wire logging agent to POST /api/log. Write to Supabase + Hindsight. Test end-to-end. Fix JSON parsing edge cases. | Build lib/scorer.ts health score algorithm. Test against dummy interaction data. Verify green/amber/red bands. |
| Hr 4 | Auth middleware (middleware.ts). /dashboard page with ClientCard grid. Mock health scores. | Build chat agent v1 in lib/agents/chat.ts. queryForChat → build system prompt → Groq streaming response. | Build onboarding seed (data/onboarding-seed.ts). 1 client with 8 realistic interactions. Test: new user signup → seed runs → data visible. |
| Hr 5 | Client detail page layout. **LogInput Verification UI**. InteractionTimeline component. Wire POST /api/log. | Wire chat agent to POST /api/chat/[clientId]. **Integrate Supabase history + Hindsight**. Test streaming. | Wire health scorer to GET /api/health/[clientId]. Test with Supabase `status` field. Verify all 3 bands. |
| Hr 6 | ChatPanel component with streaming SSE rendering. Wire to /api/chat/:id. Show typing indicator. | Memory quality test: ask 5 different questions about the seeded client. All answers must be specific, not generic. Iterate prompt. | New client form (/dashboard/clients/new). Edit/delete client pages. Verify CRUD all works with RLS. |
| Hr 7 | Wire health score badge to live /api/health. Auto-refresh after log. HealthBadge component. | Edge cases: 0 interactions (graceful empty state), 1 interaction, 20+ interactions. Handle all without errors. | Full data integrity test: create client → log 5 notes → check Supabase → check Hindsight. Every row has correct user_id. |
| Hr 8 | Loading states everywhere. **Global Search Bar / Assistant UI**. UI polish — consistent spacing, accent colours. | **Search Agent (GET /api/search)**. Response speed: chat/search should respond in <3s. Optimise retrieval LIMITs. | GitHub README v1: product overview, Hindsight explanation, setup instructions, demo script. |
| Hr 9 | Final UI: empty states, mobile check, before/after memory demo prep in the UI. | Final prompt tuning. Document exact chat examples that show memory working. Share with Person A for demo. | README final pass. Test setup instructions from scratch on a clean env. README readable in 90 seconds. |

**Hr 9 — ALL THREE JOIN A CALL: Run full demo path. Verify: log note → AI chat answers accurately → health score correct → CRUD works → landing page loads. Fix every broken handoff. This is mandatory.**

| Hours | Person A — Full-Stack | Person B — AI / Memory | Person C — Data / Systems |
| --- | --- | --- | --- |
| Hr 10 | Demo polish. Confirm demo path smooth 3× in a row. Before/after chat memory slide. | Validate AI memory quality with real interactions. Prepare 3 example Q&A pairs showing memory working. | README final check. Repo clean. .env.example file committed (no real keys). |
| Hr 11 | Record demo video. Narrate what Hindsight is doing at each step. | Support video recording. Explain memory layer if needed. | Submit README + repo. Final check: no secrets committed, setup instructions work. |

# Critical Milestones

| Hour | Milestone | Why It Matters |
| --- | --- | --- |
| End Hr 1 | Supabase schema live + all API stubs defined | Nothing can be built until the data layer exists |
| End Hr 1 | Hindsight keys + Supabase keys shared with whole team | Person A and B need both to test anything |
| End Hr 3 | Logging agent end-to-end working | First real memory written to Hindsight. Foundation of everything. |
| End Hr 5 | Chat agent streaming with real memory | The core differentiator. Must be done with time to tune. |
| End Hr 6 | Chat answers specific questions accurately | This is what you demo. Generic answers = failed product. |
| End Hr 7 | CRUD fully working with RLS isolation | Two test users must see zero overlap in their client lists. |
| End Hr 9 | Full integration pass | No surprises in the demo. Every step confirmed working. |
| End Hr 11 | Video + README submitted | Judges watch video before anything else. |

# If You Fall Behind

*   Chat agent is NON-NEGOTIABLE. It is the product. Do not cut it.
*   If landing page takes too long, ship a minimal /login page as the homepage. Add the full landing page after.
*   If health score is late, hardcode it to 72 (amber). Wire it live later.
*   If CRUD is incomplete, hard-code 2 clients. Get chat working on those.
*   The demo video is NON-NEGOTIABLE. Record it even if imperfect.