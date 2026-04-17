**ClientIQ**

System Architecture

Next.js 14 Monorepo • 4 Layers • 2 AI Agents • v2.0

# 1\. Architecture Overview

ClientIQ is a single Next.js 14 application using the App Router. Frontend pages and backend API routes live in the same repository. There are four distinct logical layers: the public marketing layer, the UI layer (React components), the agent layer (Next.js API routes), and the memory + data layer (Supabase + Hindsight).

The system is solo-user from the ground up. Every database row, every Hindsight memory, every API call is scoped to a single authenticated user. Supabase Row Level Security enforces this at the database level — no application-layer filtering required.

# 2\. Layer 1 — Public Layer (/)

The root route is a public SaaS landing page. It requires no authentication and makes no database calls. It exists purely to convert visitors into users.

| Component | Route | Responsibility |
| --- | --- | --- |
| Landing page | / | Hero, problem, features, how it works, pricing, CTA. Static. Fast. |
| Login page | /login | Email/password signup + login in a single toggle form. |
| Auth callback | /auth/callback | Handles Supabase email confirmation + OAuth code exchange. |

# 3\. Layer 2 — App Layer (/dashboard)

All authenticated UI lives under /dashboard. Middleware protects every route here — unauthenticated requests are immediately redirected to /login.

| Component | Route | Responsibility |
| --- | --- | --- |
| Dashboard | /dashboard | Grid of ClientCards. Health badges. Quick add button. Empty state for new users. |
| Client detail | /dashboard/clients/[id] | Two-panel layout: left = timeline + log input, right = AI chat panel. |
| Global Search | /dashboard/search | Search across all clients. Global AI assistant interface. |
| New client | /dashboard/clients/new | Simple form. Name, company, email, project type, status, notes. |
| Edit client | /dashboard/clients/[id]/edit | Same form pre-populated. Delete button with confirmation. |
| ClientCard | component | Health badge, last contact date, project type, quick chat shortcut. |
| ChatPanel | component | Streaming AI chat. Message history. Input with send. Loading indicator. |
| LogInput | component | Single textarea + optional source label + submit. Toast on success. |
| InteractionTimeline | component | Chronological list of past notes with extracted fields visible. |
| HealthBadge | component | Color pill. Score number. Tooltip showing breakdown. |

# 4\. Layer 3 — Agent Layer (/api)

Two AI agents handle all LLM work. Each follows the same pattern: receive request → authenticate user → query Hindsight → call Groq → return structured response.

| Agent | Route | Trigger | Core Action |
| --- | --- | --- | --- |
| Logging agent | POST /api/log | User submits a note | Extract structure (topic/preference/deadline/sentiment) → write to Supabase + Hindsight |
| Chat agent | POST /api/chat/[clientId] | User sends a chat message | Load all Hindsight memories for client + user → build context → stream Groq response |
| Health scorer | GET /api/health/[clientId] | Page load / after log | Query Supabase (interactions.status) → return score + band |
| Search agent | GET /api/search | User queries dashboard | Vector search Hindsight (user_id filter) → return cross-client matches |
| Client CRUD | GET|POST|PUT|DELETE /api/clients | UI actions | Read/write clients table via Supabase (RLS enforces user isolation) |

# 5\. Layer 4 — Memory + Data Layer

| Store | Technology | What it holds | Isolation |
| --- | --- | --- | --- |
| Supabase Postgres | @supabase/ssr + RLS | clients, interactions, chat_messages, user_profiles | Row Level Security: every row has user_id, policy enforces auth.uid() match |
| Hindsight Cloud | @hindsight/sdk | Every interaction as a semantic memory object. | Semantic isolation: user_id + client_id (interaction) or user_id (search). |
| Supabase Auth | Built-in | User accounts, sessions, JWT tokens | Each user is a distinct auth.users row. All data cascades on delete. |

# 6\. Data Flow — Logging a Note

| Step | Component | Action |
| --- | --- | --- |
| 1 | LogInput (UI) | User types raw note. Clicks submit. |
| 2 | POST /api/log | Route authenticates user. Receives { rawNote, clientId, sourceLabel }. |
| 3 | Logging agent (Groq) | Extracts: topic, preference, deadline, sentiment, confidence as JSON. |
| 4 | Supabase write | INSERT into interactions with extracted fields + user_id + client_id + status='open'. |
| 5 | UI verification | User reviews/edits extracted fields in success toast. |
| 6 | Hindsight write | writeMemory() with verified fields. |
| 7 | Health score refresh | Client card re-fetches GET /api/health/:id. Badge updates. |
| 8 | UI response | Successfully synced and stored. Note appears in timeline. |

# 7\. Data Flow — AI Chat

| Step | Component | Action |
| --- | --- | --- |
| 1 | ChatPanel (UI) | User types question. Sends POST /api/chat/:clientId with message. |
| 2 | Chat agent auth | Route authenticates user. Extracts user_id. |
| 3 | History load | Load latest 20 messages from Supabase `chat_messages` table for this thread. |
| 4 | Hindsight query | queryForChat(clientId, userId, limit=50) — returns LATEST/RELEVANT memories. |
| 5 | System prompt build | Memories + recent history are serialized into system prompt context. |
| 6 | Groq streaming | qwen3-32b streams tokens back to the API route. |
| 7 | SSE to client | API route forwards stream as SSE and ASYNC writes response to `chat_messages`. |
| 8 | ChatPanel render | Tokens appear progressively. History refreshed from Supabase on next mount. |

# 8\. Key Integration Points

**Contracts every developer must honour**

Every Hindsight write: must include user\_id AND client\_id. No exceptions.

Every Hindsight query: must filter by BOTH user\_id AND client\_id. Never client\_id alone.

Every API route: must call supabase.auth.getUser() before any data operation.

Health score: must be recalculated from Supabase data, not cached. Runs fast (pure function).

Chat history: stored in Supabase `chat_messages`. Persists across sessions and devices.

Hindsight scaling: Always use a `LIMIT` or vector-similarity threshold when querying for chat context. Never fetch "all" memories.