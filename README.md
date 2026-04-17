# ✦ ClientIQ v2.0

**ClientIQ** is a "Minimalist Modern" client intelligence platform designed specifically for solo professionals (freelancers, consultants, designers). 

Unlike traditional CRMs that focus on sales pipelines and team management, ClientIQ acts as your **Client Brain**. It uses advanced AI (Groq + Hindsight Cloud) to store every detail of every interaction as structured memory, allowing you to ask natural language questions about your business history.

## 🚀 Core Features

- **Intelligence-First Logging**: Log raw notes in seconds. Our logging agent automatically extracts topics, preferences, deadlines, and sentiment.
- **Persistent AI Chat**: A dedicated client assistant on every detail page that remembers everything you've ever logged, powered by **Hindsight Cloud**.
- **Real-Time Health Scoring**: A data-driven algorithm that tracks client relationship health based on interaction frequency, sentiment, and open items.
- **Global Memory Search**: Instant vector search across your entire client history directly from the dashboard.
- **Conflict Detection**: Proactive alerts when a client's latest request contradicts their history (e.g., UI preferences, budget shifts).

## 🎨 Design System: "Minimalist Modern"

ClientIQ follows a strict design philosophy of **Clarity through Structure**. 
- **Typography**: Calistoga (Display) for impact, Inter (Sans) for readability, and JetBrains Mono for intelligence metadata.
- **Palette**: A high-end off-white aesthetic with **Electric Blue** gradients (#0052FF → #4D7CFF) for primary intent.
- **Experience**: Asymmetric layouts, living animations via Framer Motion, and a 60/40 intelligence split for detail views.

## 🛠 Technical Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), Tailwind CSS, Framer Motion |
| **Auth & Data** | Supabase (Postgres with RLS, Auth) |
| **Logic** | Next.js Server Actions & API Routes |
| **Intelligence** | Groq (Llama-3.1-70b/8b) |
| **Memory** | Hindsight Cloud SDK |

## 📦 Getting Started

1. **Environment Variables**:
   Ensure you have a `.env.local` based on `.env.example` with valid keys for Supabase, Groq, and Hindsight.

2. **Project Setup**:
   ```bash
   npm install
   npm run dev
   ```

3. **Demo Mode**:
   If you are a new user, click the **"Seed Intelligence"** button on the empty dashboard to pre-populate your workspace with the "Project Phoenix" example client and history.

---
Built with ✦ by the ClientIQ Team.
