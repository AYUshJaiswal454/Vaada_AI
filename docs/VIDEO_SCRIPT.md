# YouTube Video Script (target 7 minutes)

**Setup before recording:** log in to the live app, clear old promises, keep tabs open for the landing page, dashboard, GitHub repo and ayushjaiswal.online. Record with QuickTime (File → New Screen Recording) or OBS, with the mic on.
**Title:** Vaada AI: An AI Agent That Keeps Your Promises | Startup Replication Challenge
**Upload:** Public or Unlisted (check that the link opens in an incognito window).

---

### 0:00–0:40 · Introduction and problem statement
"Hi, I'm Ayush Kumar, B.Tech CSE AI & ML at MIRAI School of Technology. This is Vaada AI. *Vaada* means promise.
Every day we make small promises: 'I'll send the notes tonight', 'I'll set up a call on Friday'. They're buried in emails, WhatsApp chats and meeting notes, and we forget them. To-do apps need manual entry, and AI writing tools don't know *what* we promised."

### 0:40–1:40 · Existing startup research
Show `docs/RESEARCH.md` or the README section.
"This is inspired by **Sol** from Sol Foundry, started by three ex-CRED executives. In September 2026 they raised a **$4 million seed round** from General Catalyst, Nexus Venture Partners, DeVC and Kunal Shah. Sol is proactive AI: it finds commitments in Gmail, does the work and asks for approval.
Their target is US professionals on Google Workspace, with a subscription model and invite-only access.
I also studied the open-source project **Inbox Zero**, an AGPL-licensed AI email assistant, for its reply-tracking and human-in-the-loop design. I didn't copy any code."

### 1:40–2:20 · Why this problem needs a solution
"In India, most of our commitments happen on **WhatsApp**, not just email. Sol is Gmail-only and US-first. Students, freelancers and small teams need one place that catches promises from *all* their conversations, tracks deadlines and prepares the work."

### 2:20–3:00 · Proposed product and features
Show the landing page and the comparison table.
"Vaada AI does four things: detects promises, tracks them with deadlines, uses an AI agent to draft the work, and waits for your approval. Nothing is sent without your click. Plus a daily AI brief."

### 3:00–5:30 · Live product demonstration
1. Sign up / log in on the live URL.
2. Enter your name → **Email** tab → **Load sample** → **Find my promises**. Point out: only *my* promises were found, "tomorrow evening" became a real date, confidence, priority, and the original sentence.
3. **WhatsApp** tab → Load sample → Find. Point out: "we should go to the fest sometime" was **ignored** (vague), and the UPI payment was found.
4. Show the **Due soon / Overdue** tabs and countdowns.
5. On "Send final pitch deck" click **⚡ Let Vaada do it** → an email draft appears in the approval queue → edit one line → **Approve & open in Gmail**.
6. On "Set up review call" → **Let Vaada do it** → calendar invite → **Approve** → Google Calendar opens prefilled.
7. **Meeting notes** sample → "Prepare workshop plan" → the agent picks **draft_document** → approve → .md downloads.
8. **✨ Generate** daily brief.

### 5:30–6:30 · AI features and tech stack
Show the README architecture and `app/api/act/route.js`.
"Frontend and backend are Next.js 15 with API routes, the database and login are Supabase Postgres with Row Level Security, and it's deployed on Vercel.
The AI is Google Gemini with two techniques: **structured JSON output** with a schema for extraction, and **function calling** for the agent. Gemini must choose one of four tools: draft_email, create_calendar_event, draft_document or set_reminder. The API key stays on the server, and every request checks the user's login token."

### 6:30–7:10 · Future scope and wrap-up
"Next: Gmail and Outlook sync with OAuth, WhatsApp chat-export upload, auto-send, deadline reminders, a promise score, team mode, and Hindi/Hinglish support.
The code is on GitHub at AYUshJaiswal454/Vaada_AI, and the project is linked on my portfolio, ayushjaiswal.online. Thank you!"
