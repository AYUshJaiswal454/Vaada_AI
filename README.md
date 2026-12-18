# Vaada AI — Never break a promise again

> An AI agent that finds the promises you make in emails, WhatsApp chats and meeting notes, then does the follow-up work for you: drafts the email, the calendar invite or the document. Nothing is sent until you approve.

**Live demo:** https://vaada-ai.vercel.app  <!-- replace after deploying -->
**Video walkthrough:** https://www.youtube.com/playlist?list=PLEoKjX0HsL3Y  <!-- replace after uploading -->
**Built by:** [Ayush Kumar](https://ayushjaiswal.online) · Assignment 8: AI-Powered Startup Replication Challenge

---

## 1. Product overview

*Vaada* (वादा) means **"promise"** in Hindi.

Every day we casually make promises in our messages:
"I'll send the deck by tomorrow", "let me set up a call on Friday", "I'll pay you back on UPI".
Most of them get lost in long threads and are forgotten.

Vaada AI is an **agentic AI assistant** that:

1. **Detects** every commitment *you* made in pasted emails, WhatsApp chats or meeting notes, including who it's for and when it's due.
2. **Tracks** them on a dashboard: open, due in 48 h, overdue, kept.
3. **Acts.** For each promise, an AI agent chooses the right tool (email, calendar invite, document draft or reminder) and prepares the work.
4. **Waits for approval.** You edit and approve. One click opens it in Gmail or Google Calendar.
5. **Briefs you** with an AI-generated daily summary of what you owe people.

## 2. Problem statement

- Knowledge workers, students and freelancers make many small commitments every week across email, WhatsApp and meetings.
- These promises live inside long conversations. There is no single list of "things I said I'd do".
- Existing to-do apps need **manual entry**. People skip that step, so promises get missed, deadlines slip and trust is damaged.
- AI email tools only help you **write**. You still have to remember **what** to write and **when**.

**Vaada AI turns conversations into a tracked list of promises and prepares the work to keep them.**

## 3. Startup inspiration and funding reference

| | |
|---|---|
| **Startup** | **Sol** by Sol Foundry Inc. (hellosol.app) |
| **Founders** | Anish Karan, Prateek Srivastava, Ranjith Nair (ex-CRED executives) |
| **Funding** | **$4 Mn seed**, announced **21–23 Sept 2026** |
| **Investors** | General Catalyst, Nexus Venture Partners, DeVC, Peercheque, Kunal Shah |
| **What it does** | A proactive AI that finds commitments expressed in Gmail, does the needed work and comes back for approval |
| **Target audience** | Busy professionals on Google Workspace (US-first, invite-only waitlist) |
| **Business model** | B2B/prosumer SaaS subscription, with selective access first |

Sources: Inc42 ("Sol Foundry Raises $4 Mn To Automate Email Commitments With AI"), Business Wire press release (23 Sept 2026), YourStory, Analytics India Magazine.

See [`docs/RESEARCH.md`](docs/RESEARCH.md) for the full research (problem, audience, business model, competitors, what Vaada does differently).

### How Vaada AI is different (original contribution)

| Feature | Sol | Vaada AI |
|---|---|---|
| Sources | Gmail only | Email **+ WhatsApp chats + meeting notes** |
| Market | US-first, invite-only | **Indian students, freelancers, small teams**, open sign-up |
| Deadline tracking | — | Open / due-soon / overdue dashboard with live countdowns |
| Daily AI brief | — | Yes |
| Approval | Yes | Yes, with **fully editable drafts** |

## 4. Open-source reference and license

| | |
|---|---|
| **Repository** | [elie222/inbox-zero](https://github.com/elie222/inbox-zero): open-source AI email assistant (13k+ stars) |
| **License** | **GNU AGPL-3.0** |
| **What I studied** | Its AI "reply tracking" (emails you need to reply to), AI rules and pre-drafted replies, and the human-in-the-loop design |
| **How I used it** | As a reference for architecture and UX ideas only. **No code was copied.** All Vaada AI code is written from scratch. |

Vaada AI itself is released under the **MIT License** (see [`LICENSE`](LICENSE)).

## 5. Features and screenshots

| Feature | Description |
|---|---|
| 🔐 Auth | Email and password sign-up/login (Supabase Auth) |
| 🧠 Promise extraction | Gemini reads text and returns structured JSON: title, recipient, email, ISO deadline, priority, category, exact source sentence, confidence |
| 🕒 Smart deadlines | "tomorrow evening", "by Friday", "EOD", "next Wednesday" are resolved using your real timezone |
| 📊 Dashboard | Stats + Open / Due soon / Overdue / Kept tabs, live countdowns, colour-coded urgency |
| ⚡ Action agent | Gemini **function calling** picks one of 4 tools: `draft_email`, `create_calendar_event`, `draft_document`, `set_reminder` |
| ✅ Approval queue | Edit drafts, then approve: opens Gmail compose, Google Calendar or downloads `.md` / `.ics` |
| ✨ Daily brief | AI summary: overdue first, then today, then this week, plus what to do first |
| 🧪 One-click samples | Demo email thread, WhatsApp chat and meeting notes |
| 🛡️ Security | Row Level Security in Postgres, Gemini key only on the server, user JWT checked on every API call |

Screenshots (add yours to `docs/screenshots/`):

| Landing | Dashboard | Approval queue |
|---|---|---|
| ![Landing](docs/screenshots/landing.png) | ![Dashboard](docs/screenshots/dashboard.png) | ![Approval](docs/screenshots/approval.png) |

## 6. Technology stack

| Layer | Tech |
|---|---|
| Frontend | **Next.js 15** (App Router), React 19, custom CSS |
| Backend | **Next.js API routes** (Node.js serverless functions): `/api/extract`, `/api/act`, `/api/digest` |
| Database | **Supabase PostgreSQL** with Row Level Security |
| Auth | Supabase Auth (email + password, JWT) |
| AI | **Google Gemini API** (`gemini-3.6-flash`): structured JSON output + function calling |
| Deployment | **Vercel** |
| Version control | GitHub |

### Architecture

```
Browser (Next.js React UI)
   │  paste text / click "Let Vaada do it" / approve
   ▼
Next.js API routes (Vercel serverless) ── verifies Supabase JWT
   │                         │
   │ Gemini REST API         │ Supabase (Postgres + RLS)
   ▼                         ▼
 1. /api/extract  → structured JSON → commitments table
 2. /api/act      → function call   → actions table (awaiting_approval)
 3. /api/digest   → text brief
   │
   ▼
Approve → Gmail compose / Google Calendar / .ics / .md download
```

## 7. AI implementation details

**Step 1: Extraction (structured output).** `app/api/extract/route.js`
- A system prompt tells Gemini to extract **only promises made by the user** (not other people's), ignore vague wishes ("we should catch up sometime"), and resolve relative dates using the current time and timezone sent from the browser.
- `responseMimeType: application/json` + a `responseSchema` forces valid JSON every time: title, recipient, recipient_email, deadline (ISO 8601), priority, category, source_excerpt, confidence.
- Low-confidence items (< 0.4) are filtered out before saving.

**Step 2: Action agent (function calling).** `app/api/act/route.js`
- Gemini gets 4 tool declarations (`draft_email`, `create_calendar_event`, `draft_document`, `set_reminder`) with `functionCallingConfig.mode = "ANY"`, so it **must choose a tool** and fill its arguments.
- The chosen tool and arguments are saved as an `action` with status `awaiting_approval`. The agent never sends anything itself (**human-in-the-loop**).

**Step 3: Daily brief.** `app/api/digest/route.js`
- Open promises are sent to Gemini, which writes a ≤120-word prioritised brief.

**Safety and privacy**
- The Gemini key lives only in server environment variables.
- Every API route verifies the user's Supabase JWT, and database queries run *as that user*, so RLS blocks access to anyone else's data.
- Input is limited to 15,000 characters per request.

## 8. Installation

```bash
git clone https://github.com/AYUshJaiswal454/Vaada_AI.git
cd vaada-ai
npm install
cp .env.example .env.local   # fill in your keys
npm run dev                  # http://localhost:3000
```

1. Create a free project at [supabase.com](https://supabase.com). In **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql).
2. Copy **Project URL** and **anon public key** (Project Settings → API) into `.env.local`.
3. Get a Gemini API key at [aistudio.google.com](https://aistudio.google.com/apikey) and put it in `GEMINI_API_KEY`.
4. Optional for quick demos: Supabase → Authentication → Sign In / Providers → Email → turn off **Confirm email**.

Full step-by-step guide, including deployment: [`docs/SETUP.md`](docs/SETUP.md).

## 9. Live deployment

- **App:** https://vaada-ai.vercel.app
- **Developer portfolio:** https://ayushjaiswal.online

## 10. Future scope

- **Gmail and Outlook sync** via OAuth: scan sent mail automatically instead of pasting.
- **WhatsApp Business API / chat export upload** (.txt / .zip).
- **Auto-send on approval** through the Gmail API, and real Google Calendar event creation.
- **Push / email / WhatsApp reminders** before deadlines (cron jobs).
- **Promise score:** how reliably you keep your word, with weekly reports.
- **Team mode:** shared promises for project groups and clubs.
- **Hindi and Hinglish support**, plus a voice note → promise flow.
- **Browser extension** to catch promises right inside Gmail.

## Project structure

```
app/
  page.js               Landing page
  login/page.js         Sign in / Sign up
  dashboard/page.js     Main app
  api/extract/route.js  AI: find promises (structured output)
  api/act/route.js      AI: action agent (function calling)
  api/digest/route.js   AI: daily brief
components/             CommitmentCard, ActionCard, Logo
lib/                    gemini.js, supabase clients, links (Gmail/Calendar/.ics), time helpers, samples
supabase/schema.sql     Tables + Row Level Security
docs/                   Research, setup guide, video script, screenshots
```

## License

MIT © 2026 Ayush Kumar
