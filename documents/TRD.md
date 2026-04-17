**ClientIQ**

Technical Requirements Document

Next.js 14 • Supabase • Hindsight Cloud • Groq API • v2.0

# 1\. Technology Stack

| Frontend | Next.js 14 (App Router), React 18, Tailwind CSS, Framer Motion |
| --- | --- |
| Backend | Next.js API Routes (/app/api/*) — same repo, same deploy |
| Auth + Database | Supabase: email/password auth + Postgres + Row Level Security. Replaces SQLite entirely. |
| Memory layer | Hindsight Cloud SDK — every interaction stored as semantic memory per user_id + client_id |
| LLM | Groq API — qwen/qwen3-32b (fast, generous free tier) |
| State management | React useState / useContext + Server Components where possible |
| Design system | Minimalist Modern (Calistoga + Inter + JetBrains Mono, Electric Blue #0052FF accent) |
| Env vars | NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, GROQ_API_KEY, HINDSIGHT_API_KEY, HINDSIGHT_INDEX_ID |

# 2\. Project Structure

| Path | Purpose |
| --- | --- |
| app/page.tsx | Public SaaS landing page — Hero, Features, Pricing, CTA |
| app/login/page.tsx | Auth page — signup / login, toggles between modes |
| app/auth/callback/route.ts | Supabase OAuth + email confirmation handler |
| app/dashboard/page.tsx | Per-user client dashboard — grid of ClientCards |
| app/dashboard/clients/[id]/page.tsx | Client detail — timeline + AI chat panel + health score |
| app/dashboard/clients/new/page.tsx | New client form |
| app/api/log/route.ts | POST: extract note structure → Supabase write (status: open) |
| app/api/chat/[clientId]/route.ts | POST: Fetch history (Supabase) + memories (Hindsight) → Stream response |
| app/api/search/route.ts | GET: Global vector search across all clients via Hindsight |
| app/api/health/[clientId]/route.ts | GET: calculate health score from Supabase metadata |
| app/api/clients/route.ts | GET/POST: list + create clients |
| app/api/clients/[id]/route.ts | PUT/DELETE: update + delete client |
| middleware.ts | Route protection — redirects unauthenticated users from /dashboard/* |
| lib/supabase/client.ts | Browser Supabase client (createBrowserClient) |
| lib/supabase/server.ts | Server Supabase client (createServerClient with cookies) |
| lib/hindsight.ts | Hindsight SDK wrapper: writeMemory, queryByClient, queryForChat |
| lib/agents/logging.ts | Logging agent: Groq extraction → topic/preference/deadline/sentiment JSON |
| lib/agents/chat.ts | Chat agent: load Hindsight memories + Groq conversational response |
| lib/scorer.ts | Health score algorithm — pure function, no LLM |
| lib/clients.ts | Supabase CRUD helpers for clients table |
| lib/interactions.ts | Supabase CRUD helpers for interactions table |
| components/ClientCard.tsx | Client card — health badge, last contact, quick actions |
| components/ChatPanel.tsx | AI chat interface — message list + input + streaming response |
| components/LogInput.tsx | Note entry — single textarea with source label |
| components/InteractionTimeline.tsx | Scrollable list of past logged interactions |
| components/HealthBadge.tsx | Green/amber/red pill with score number |
| data/onboarding-seed.ts | Seed 1 example client for new user on first signup |

# 3\. API Contract

## POST /api/log

Request: { rawNote: string, clientId: string, sourceLabel?: string }

Response: { success: true, extracted: { topic, preference, deadline, sentiment, confidence } }

Side effects: INSERT into interactions table, writeMemory to Hindsight

## POST /api/chat/\[clientId\] (streaming)

Request: { message: string }

Response: Server-Sent Events stream of text chunks.

Process: Load history from `chat_messages` → query Hindsight (limit 50) → build context → Groq stream → SSE.

## GET /api/search

Request Query: ?q=string

Response: { results: { clientId, clientName, snippet, relevance }[] }

Process: user_id scoped vector search in Hindsight.

## GET /api/health/\[clientId\]

Response: { score: number, band: "green"|"amber"|"red",

breakdown: { frequency, sentiment, openItems, recency } }

## GET/POST /api/clients

GET Response: { clients: Client\[\] } — scoped to auth user via RLS

POST Request: { name, company, email, projectType, projectStatus, notes }

POST Response: { client: Client }

## PUT/DELETE /api/clients/\[id\]

PUT Request: Partial<Client>

PUT Response: { client: Client }

DELETE Response: { success: true }

# 4\. Supabase Schema

## clients table

CREATE TABLE clients (

id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),

user\_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

name TEXT NOT NULL,

company TEXT,

email TEXT,

project\_type TEXT,

project\_status TEXT DEFAULT 'active',

notes TEXT,

created\_at TIMESTAMPTZ DEFAULT now(),

updated\_at TIMESTAMPTZ DEFAULT now()

);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY clients\_owner ON clients

USING (user\_id = auth.uid()) WITH CHECK (user\_id = auth.uid());

## interactions table

CREATE TABLE interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  raw_note TEXT NOT NULL,
  topic TEXT,
  preference TEXT,
  deadline TEXT,
  sentiment NUMERIC(3,2),
  confidence NUMERIC(3,2),
  source_label TEXT,
  status TEXT DEFAULT 'open', -- 'open' or 'resolved'
  hindsight_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY interactions_owner ON interactions
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

## chat_messages table

CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  role TEXT NOT NULL, -- 'user' or 'assistant'
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY chat_history_owner ON chat_messages
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

# 5\. Hindsight Memory Schema

| Field | Type | Description |
| --- | --- | --- |
| user_id | string | Owning user UUID — always required. Primary isolation key. |
| client_id | string | Client UUID — always required. Secondary retrieval key. |
| topic | string | AI-extracted subject: design, budget, timeline, communication, etc. |
| preference | string | Extracted preference or decision from the note. |
| deadline | string | null | Extracted deadline if present in the note. |
| raw_note | string | Original unstructured text, preserved verbatim. |
| source_label | string | null | User-supplied context label (e.g. "call", "email"). |
| timestamp | ISO8601 | When the interaction was logged. |
| sentiment | number | 0–1 sentiment score extracted by LLM from the note. |

**Isolation rule**

Every Hindsight write and every Hindsight query MUST include both user\_id and client\_id.

Never query by client\_id alone — this would allow cross-user memory leakage.

# 6\. Health Score Algorithm (Rebuilt for Solo Use)

All inputs are computable from real Supabase + Hindsight data. No fake fields.

score = (frequencyScore × 0.35)

\+ (sentimentScore × 0.35)

\+ (openItemsScore × 0.20)

\+ (recencyScore × 0.10)

frequencyScore: interactions in last 30 days.

\>= 8 → 100, >= 4 → 75, >= 1 → 50, 0 → 0

sentimentScore: avg sentiment across last 10 interactions × 100.

Falls naturally between 0–100.

openItemsScore: 100 − (openDeadlineCount × 20), min 0.

Open deadline = interaction with `deadline` field and `status = 'open'`. No LLM required at runtime.

recencyScore: days since last interaction.

<= 7 → 100, <= 14 → 80, <= 30 → 60, <= 60 → 30, > 60 → 0

band: score >= 75 → green, >= 45 → amber, else red

# 7\. LLM Prompt Templates

## Logging agent system prompt

You are a data extraction agent for a freelance client management tool.

Extract structured fields from a raw interaction note.

Return ONLY a JSON object with these exact fields:

topic (string), preference (string), deadline (string or null),

sentiment (number 0-1), confidence (number 0-1)

No preamble, no markdown, just the JSON object.

## Chat agent system prompt

You are a personal client intelligence assistant for a solo professional.

Interaction history (relevant memories):
{memoriesJSON}

Recent chat context:
{recentMessagesJSON}

Answer questions specifically and concisely. Fetch relevant memories if the user asks about the past.

# 8\. Environment Variables

\# .env.local

NEXT\_PUBLIC\_SUPABASE\_URL=https://your-project.supabase.co

NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY=your-anon-key

SUPABASE\_SERVICE\_ROLE\_KEY=your-service-role-key # server only, never expose

GROQ\_API\_KEY=your-groq-key

HINDSIGHT\_API\_KEY=your-hindsight-key

HINDSIGHT\_INDEX\_ID=your-index-id