**ClientIQ**

Product Requirements Document

Solo Client Intelligence Platform • v2.0

# 1\. Product Overview

| Token | Value |
| --- | --- |
| Product name | ClientIQ — Solo Client Intelligence Platform |
| Version | 2.0 — Solo SaaS Rebuild |
| Stack | Next.js 14 (App Router), Supabase Auth + Postgres, Hindsight Cloud, Groq LLM |
| Target users | Freelancers, solo consultants, independent designers and developers managing 3–30 clients |
| Core tagline | Every client. Every detail. Always at your fingertips. |
| Core differentiation | Persistent AI memory per client. One question answers everything you've ever noted. |

# 2\. Problem Statement

Solo professionals manage client relationships entirely from memory and scattered notes. The consequences are real and costly:

*   Details from a call six weeks ago are forgotten by the next project phase.
*   Context is lost between projects — you cannot recall what a client said about budget last year.
*   No tool exists that learns from your own notes and answers natural questions about your clients.
*   Generic CRMs are built for teams and are far too complex and expensive for solo use.
*   Pre-call preparation takes 15–20 minutes searching emails, notes, and memory.

# 3\. Product Vision

ClientIQ is the solo professional's AI-powered client brain. Every interaction you log — a call note, a preference, a deadline, a concern — is permanently stored as a structured memory. When you need to know anything about any client, you simply ask. The AI answers from your own history, with full context, no hallucination.

**The core loop**

Log a note → AI extracts structure → stored in Hindsight → ask any question → AI answers from memory.

The longer you use it, the smarter it gets. Every note makes future answers more accurate.

# 4\. User Stories

| # | As a... | I want to... | So that... |
| --- | --- | --- | --- |
| 1 | Solo freelancer | Log a raw note after any client interaction in under 10 seconds | Nothing is ever forgotten |
| 2 | Solo freelancer | Ask the AI anything about a client in plain English | I get instant answers without digging through notes |
| 3 | Solo freelancer | See a health score for each client | I know at a glance which relationships need attention |
| 4 | Solo freelancer | Get a pre-call briefing for any client | I walk into every call fully prepared |
| 5 | Solo freelancer | Add, edit, and delete clients easily | My workspace reflects my current client list |
| 6 | Solo freelancer | See all my clients on a single dashboard | I have a single source of truth for my business |
| 7 | New user | Sign up and see a working example client | I understand the product value immediately |

# 5\. Feature Specifications

## F1 — One-Line Interaction Logging

Any note the user types is transformed into structured memory automatically.

*   Input: free-text note in a single textarea. No forms, no dropdowns, no required fields.
*   AI extracts: topic, preference, deadline (if any), sentiment score (0–1), confidence.
*   Output: stored in Supabase (`interactions` with status='open') AND Hindsight (semantic memory object).
*   UI feedback: Success toast showing extracted fields with an **Edit/Confirm** button for user verification before final Hindsight commit.
*   Source label: optional free-text field (e.g. "call", "email", "slack").

## F2 — AI Agent Chat (Core Feature)

Per-client conversational AI that has full memory of everything ever logged. This is the primary differentiator.

*   Interface: chat panel on each client's detail page. Persistent history stored in Supabase.
*   Memory: Hindsight retrieves **most relevant/recent** interactions for client_id + user_id.
*   Context: Full history persistence across browser sessions and devices.
*   Example queries: "What did we agree about the budget?" / "What are their design preferences?" / "Any open items?"
*   Tone: answers like a briefed assistant, not a search engine. Conversational and specific.

## F3 — Client Health Score

Color-coded score (0–100) calculated from real data that the solo user actually generates.

*   Interaction frequency (35%): how often notes are being logged. Decays over time if no activity.
*   Sentiment trend (35%): average sentiment across last 10 interactions. Extracted by logging agent.
*   Open items (20%): count of unresolved deadlines or flagged topics. Lower = healthier.
*   Days since last contact (10%): bonus for recent contact, penalty for long silence.
*   Bands: 75–100 = green, 45–74 = amber, 0–44 = red.

## F4 — Client CRUD

Full create, read, update, delete for client profiles. Owned per user via Supabase RLS.

*   Fields: name, company, email, project type, project status, notes (freetext).
*   Each client gets its own detail page at /dashboard/clients/\[id\].

## F5 — Global Intelligence (Dashboard Search)

A global entry point for cross-client retrieval.

*   Interface: Search bar on the main dashboard.
*   Logic: Queries Hindsight across ALL user clients (filtered by user_id).
*   Use Case: "Show me all clients interested in React Native" or "Who has a deadline tomorrow?"

## F5 — SaaS Landing Page

Public marketing page at /. Converts visitors to signed-up users.

*   Sections: Hero, Problem, Features, How It Works, Pricing, CTA.
*   Design: Minimalist Modern design system (Calistoga + Inter, Electric Blue accent, animated hero).
*   No auth required. Completely static. Fast load.

## F6 — Authentication

Supabase Auth. Each user is fully isolated — their clients, their notes, their AI memories.

*   Email + password signup and login.
*   JWT session via cookie. Middleware protects all /dashboard/\* routes.
*   On first signup: one example client pre-seeded to demonstrate the product.

# 6\. Acceptance Criteria

| Item | Detail | Status |
| --- | --- | --- |
| Log a note | Stored in Supabase, user verifies extraction, then Hindsight write | ✅ Pass |
| AI chat answers accurately | Response references specific past notes, fetches relevant subset | ✅ Pass |
| AI chat persists history | Refresh page, previous conversation remains visible | ✅ Pass |
| Global Search | Queries across multiple clients and returns specific results | ✅ Pass |
| Health score updates | Score recalculates after each new verified note | ✅ Pass |
| Client CRUD | Add/edit/delete all work, RLS isolates users | ✅ Pass |
| New user onboarding | First signup shows 1 pre-seeded example client | ✅ Pass |
| Landing page | / renders without auth, /dashboard redirects to /login | ✅ Pass |

# 7\. Non-Goals

*   Team or agency accounts — this is a solo tool.
*   Real-time collaboration or shared client views.
*   Email or calendar integrations.
*   Mobile app (desktop-first, responsive as a bonus).
*   Payment processing or billing flows.