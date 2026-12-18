<div align="center">

<img src="docs/screenshots/landing.png" alt="Vaada AI landing page" width="100%" />

# 🤝 Vaada AI

### Never break a *vaada* (promise) again.

**An AI agent that finds the promises you make in emails, WhatsApp chats and meeting notes, then drafts the follow-up work and waits for your approval.**

<br/>

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-vaada--ai.vercel.app-F59E0B?style=for-the-badge)](https://vaada-ai.vercel.app)
[![Video](https://img.shields.io/badge/YouTube-Watch_Demo-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/playlist?list=PLEoKjX0HsL3Y)
[![Portfolio](https://img.shields.io/badge/Portfolio-ayushjaiswal.online-111827?style=for-the-badge)](https://ayushjaiswal.online)

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

<sub>Built by <a href="https://ayushjaiswal.online"><b>Ayush Kumar</b></a> · B.Tech CSE (AI &amp; ML) · Assignment 8: AI-Powered Startup Replication Challenge</sub>

</div>

---

## 📑 Table of contents

1. [Product overview](#overview)
2. [Problem statement](#problem)
3. [Startup inspiration and funding](#startup)
4. [Open-source reference and license](#open-source)
5. [Features and screenshots](#features)
6. [Tech stack](#tech-stack)
7. [AI implementation](#ai)
8. [Installation](#installation)
9. [Live deployment](#deployment)
10. [Future scope](#future-scope)

---

<a id="overview"></a>

## 💡 Product overview

*Vaada* (वादा) is Hindi for **promise**.

Every day we make small promises in our messages: *"I'll send the deck by tomorrow"*, *"let me set up a call on Friday"*, *"I'll pay you back on UPI"*. Most of them get buried in long threads and forgotten.

Vaada AI is an **agentic AI assistant** that works in four steps:

| Step | What happens |
|:---:|---|
| 🔍 **Detect** | Paste an email thread, WhatsApp chat or meeting notes. Gemini finds every promise **you** made: what, to whom, and by when. |
| 📊 **Track** | Every promise lands on a dashboard (Open, Due in 48 h, Overdue, Kept) with live countdowns. |
| ⚡ **Act** | For each promise, the agent picks a tool (email, calendar invite, document or reminder) and prepares the work. |
| ✅ **Approve** | You review and edit the draft. One click opens it in Gmail or Google Calendar. Nothing is sent without you. |

Plus an **AI daily brief** that tells you what you owe people today.

---

<a id="problem"></a>

## 🎯 Problem statement

- Students, freelancers and small teams make many small commitments every week across **email, WhatsApp and meetings**.
- Those promises live inside long conversations. There is **no single list** of "things I said I'd do".
- To-do apps need **manual entry**, which people skip, so deadlines slip and trust gets damaged.
- AI email tools only help you **write**. You still have to remember **what** to write and **when**.

> **Vaada AI turns conversations into a tracked list of promises, and prepares the work to keep them.**

---

<a id="startup"></a>

## 🚀 Startup inspiration and funding

<table>
<tr><td><b>Startup</b></td><td><b>Sol</b> by Sol Foundry Inc. (hellosol.app)</td></tr>
<tr><td><b>Founders</b></td><td>Anish Karan, Prateek Srivastava, Ranjith Nair (ex-CRED executives)</td></tr>
<tr><td><b>Funding</b></td><td>💰 <b>$4 Mn seed</b>, announced <b>Sept 2026</b></td></tr>
<tr><td><b>Investors</b></td><td>General Catalyst, Nexus Venture Partners, DeVC, Peercheque, Kunal Shah</td></tr>
<tr><td><b>What it does</b></td><td>Proactive AI that finds commitments in Gmail, does the work and comes back for approval</td></tr>
<tr><td><b>Target audience</b></td><td>Busy professionals on Google Workspace (US-first, invite-only)</td></tr>
<tr><td><b>Business model</b></td><td>Prosumer / B2B SaaS subscription</td></tr>
</table>

📰 **Sources:** Inc42, Business Wire press release, YourStory, Analytics India Magazine.
📄 Full research (audience, business model, competitors): [`docs/RESEARCH.md`](docs/RESEARCH.md)

### 🆚 What Vaada AI does differently

| | Sol | **Vaada AI** |
|---|---|---|
| Sources | Gmail only | ✉️ Email + 💬 **WhatsApp** + 📝 **meeting notes** |
| Market | US-first, invite-only | 🇮🇳 **Indian students, freelancers, small teams**, open sign-up |
| Deadline tracking | — | ✅ Open / due-soon / overdue dashboard |
| Daily AI brief | — | ✅ |
| Human approval | ✅ | ✅ with **fully editable drafts** |

---

<a id="open-source"></a>

## 📚 Open-source reference and license

| | |
|---|---|
| **Repository** | [elie222/inbox-zero](https://github.com/elie222/inbox-zero), an open-source AI email assistant |
| **License** | GNU **AGPL-3.0** |
| **What I studied** | Reply tracking, AI rules, pre-drafted replies and the human-in-the-loop design |
| **Code reuse** | **None.** Used only as a reference for ideas. All Vaada AI code is written from scratch. |

Vaada AI is released under the [**MIT License**](LICENSE).

---

<a id="features"></a>

## ✨ Features and screenshots

| | Feature | Details |
|:---:|---|---|
| 🔐 | **Auth** | Email and password sign-up / login with Supabase Auth |
| 🧠 | **Promise extraction** | Gemini returns structured JSON: title, recipient, email, ISO deadline, priority, category, source sentence, confidence |
| 🕒 | **Smart deadlines** | "tomorrow evening", "by Friday", "EOD" are resolved in your own timezone |
| 📊 | **Dashboard** | Stats, Open / Due soon / Overdue / Kept tabs, live countdowns |
| ⚡ | **Action agent** | Gemini **function calling** chooses `draft_email`, `create_calendar_event`, `draft_document` or `set_reminder` |
| ✅ | **Approval queue** | Edit, then approve: opens Gmail compose or Google Calendar, or downloads `.md` / `.ics` |
| ✨ | **Daily brief** | AI summary: overdue first, then today, then this week |
| 🧪 | **One-click samples** | Demo email, WhatsApp chat and meeting notes |
| 🛡️ | **Security** | Row Level Security, server-only Gemini key, JWT checked on every API call |

<table>
<tr>
<td width="50%"><b>📊 Dashboard: promises found by the AI</b><br/><img src="docs/screenshots/dashboard.png" alt="Dashboard" /></td>
<td width="50%"><b>✅ Approval queue: email drafted by the agent</b><br/><img src="docs/screenshots/approval.png" alt="Approval queue" /></td>
</tr>
</table>

---

<a id="tech-stack"></a>

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| 🎨 Frontend | **Next.js 15** (App Router), React 19, custom CSS |
| ⚙️ Backend | **Next.js API routes** (Node.js serverless): `/api/extract`, `/api/act`, `/api/digest` |
| 🗄️ Database | **Supabase PostgreSQL** with Row Level Security |
| 🔐 Auth | Supabase Auth (JWT) |
| 🤖 AI | **Google Gemini API**: structured JSON output + function calling |
| 🚀 Deployment | **Vercel** |
| 🧾 Version control | GitHub |

### 🏗️ Architecture

```mermaid
flowchart LR
    U([👤 User]) -->|paste chat / click| UI[Next.js UI]
    UI -->|JWT| API{{Next.js API routes}}
    API -->|/api/extract<br/>JSON schema| G[(Google Gemini)]
    API -->|/api/act<br/>function calling| G
    API -->|/api/digest| G
    API <-->|RLS queries| DB[(Supabase<br/>PostgreSQL)]
    UI -->|Approve| OUT[📧 Gmail / 📅 Google Calendar / 📄 .md / ⏰ .ics]
```

---

<a id="ai"></a>

## 🤖 AI implementation

<details open>
<summary><b>1️⃣ Promise extraction: structured output</b> (<code>app/api/extract/route.js</code>)</summary>
<br/>

- The system prompt tells Gemini to extract **only promises made by the user**, ignore vague wishes ("we should catch up sometime"), and resolve relative dates using the user's current time and timezone.
- `responseMimeType: "application/json"` plus a `responseSchema` forces valid JSON every time.
- Low-confidence results (below 0.4) are dropped before saving.
</details>

<details open>
<summary><b>2️⃣ Action agent: function calling</b> (<code>app/api/act/route.js</code>)</summary>
<br/>

- Gemini receives 4 tool declarations: `draft_email`, `create_calendar_event`, `draft_document`, `set_reminder`.
- `functionCallingConfig.mode = "ANY"` makes it **choose one tool** and fill in its arguments.
- The result is saved as an action with status `awaiting_approval`. The agent never sends anything itself (**human in the loop**).
</details>

<details open>
<summary><b>3️⃣ Daily brief</b> (<code>app/api/digest/route.js</code>)</summary>
<br/>

- Open promises are sent to Gemini, which writes a short, prioritised brief (at most 120 words).
</details>

<details>
<summary><b>🛡️ Safety, speed and privacy</b></summary>
<br/>

- The Gemini key lives only in server environment variables.
- Every API route verifies the Supabase JWT, and queries run **as that user**, so Row Level Security blocks everyone else's data.
- `thinkingLevel: "low"` keeps responses fast, with a 90-second timeout so requests never hang.
- Input is capped at 15,000 characters per request.
</details>

---

<a id="installation"></a>

## 📦 Installation

```bash
git clone https://github.com/AYUshJaiswal454/Vaada_AI.git
cd Vaada_AI
npm install
cp .env.example .env.local   # add your keys
npm run dev                  # → http://localhost:3000
```

| Step | What to do |
|:---:|---|
| 1 | Create a free project at [supabase.com](https://supabase.com) and run [`supabase/schema.sql`](supabase/schema.sql) in the **SQL Editor**. |
| 2 | Copy the **Project URL** and **publishable key** into `.env.local`. |
| 3 | Get a Gemini key at [aistudio.google.com](https://aistudio.google.com/apikey) and set `GEMINI_API_KEY`. |
| 4 | *(Optional)* Supabase → Authentication → Email → turn off **Confirm email** for quick demos. |

📘 Step-by-step guide, including deployment: [`docs/SETUP.md`](docs/SETUP.md)

<details>
<summary><b>Environment variables</b></summary>
<br/>

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase public key (safe in the browser) |
| `GEMINI_API_KEY` | Gemini API key (**server only**) |
| `GEMINI_MODEL` | Optional, e.g. `gemini-3.5-flash-lite` |
| `GEMINI_THINKING` | Optional: `low` / `medium` / `high` / `off` |
</details>

---

<a id="deployment"></a>

## 🌐 Live deployment

| | Link |
|---|---|
| 🚀 **App** | **https://vaada-ai.vercel.app** |
| 🎥 **Video walkthrough** | https://www.youtube.com/playlist?list=PLEoKjX0HsL3Y |
| 👤 **Developer portfolio** | https://ayushjaiswal.online |

---

<a id="future-scope"></a>

## 🔮 Future scope

- [ ] 📬 **Gmail and Outlook sync** via OAuth: scan sent mail automatically, no pasting
- [ ] 💬 **WhatsApp chat-export upload** (`.txt` / `.zip`)
- [ ] 📤 **Auto-send on approval** through the Gmail API, with real Google Calendar events
- [ ] 🔔 **Reminders** before deadlines (push, email, WhatsApp)
- [ ] 📈 **Promise score:** how reliably you keep your word, with weekly reports
- [ ] 👥 **Team mode** for project groups, clubs and agencies
- [ ] 🗣️ **Hindi / Hinglish** support and voice note → promise
- [ ] 🧩 **Browser extension** that catches promises right inside Gmail

---

## 📁 Project structure

```
app/
├── page.js                  # Landing page
├── login/page.js            # Sign in / sign up
├── dashboard/page.js        # Main app
└── api/
    ├── extract/route.js     # AI: find promises (structured output)
    ├── act/route.js         # AI: action agent (function calling)
    └── digest/route.js      # AI: daily brief
components/                  # CommitmentCard, ActionCard, Logo
lib/                         # gemini.js, supabase clients, links, time, samples
supabase/schema.sql          # Tables + Row Level Security
docs/                        # Research, setup guide, video script, screenshots
```

---

<div align="center">

**Made with ❤️ by [Ayush Kumar](https://ayushjaiswal.online)**

[GitHub](https://github.com/AYUshJaiswal454) · [LinkedIn](https://www.linkedin.com/in/ayush-kumar-5ba928380) · [Portfolio](https://ayushjaiswal.online)

<sub>MIT License © 2026 Ayush Kumar</sub>

</div>
