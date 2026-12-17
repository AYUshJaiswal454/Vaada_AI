# Startup Research: Sol (Sol Foundry Inc.)

## 1. The startup

| | |
|---|---|
| Name | **Sol**, by Sol Foundry Inc. |
| Website | hellosol.app |
| Founded | 2025 (idea formed August 2025) |
| Founders | Anish Karan (CEO), Prateek Srivastava, Ranjith Nair, all former **CRED** executives |
| Funding | **$4 Mn seed** (about ₹38 Cr), came out of stealth **22–23 September 2026** |
| Investors | **General Catalyst** and **Nexus Venture Partners** (lead), DeVC, Peercheque, **Kunal Shah** (CRED founder) |
| Status at funding | Selective access + waitlist, 100+ users on the pre-launch platform, US-first, runs on Google Workspace |

**Sources**
- Inc42: "Sol Foundry Raises $4 Mn To Automate Email Commitments With AI" (Sept 2026)
- Business Wire: "Sol From Sol Foundry Inc. Emerges From Stealth With $4M for AI That Finds and Does the Work You Promised in Email" (23 Sept 2026)
- YourStory: "AI startup Sol raises $4M from General Catalyst, Kunal Shah and others" (Sept 2026)
- Analytics India Magazine: "Sol Emerges From Stealth With $4 Mn Haul to Build AI Assistant for Email Management"

## 2. Problem statement (as identified by Sol)

- Professionals make commitments in email all day ("I'll send the deck", "I'll set up time").
- Inbox AI so far only helps with **drafting**. The user still has to notice the commitment, create a task and prompt the AI.
- Commitments that live only inside email threads get forgotten, which hurts productivity and trust.

Sol's answer is **proactive AI**: it finds the commitment, starts the work on its own (research, documents, presentations, meeting coordination) and returns the result for the user's approval.

## 3. Target audience

| Sol | Vaada AI (my version) |
|---|---|
| Busy professionals, founders and managers on Google Workspace, US-first | **Indian college students, freelancers, small teams and clubs**, whose promises are spread across **WhatsApp**, email and meeting notes |

India-specific insight: a large share of everyday commitments in India happen on **WhatsApp**, not email. A Gmail-only tool misses most of them.

## 4. Business model

**Sol:** subscription SaaS for professionals and teams (prosumer → B2B), starting with selective access to build quality and word of mouth.

**Vaada AI (proposed):**
- **Free:** paste-based extraction, 30 promises/month, daily brief.
- **Pro (₹99/month for students, ₹299/month for freelancers):** Gmail/Outlook sync, WhatsApp export upload, auto-send on approval, reminders.
- **Teams (₹199/user/month):** shared promises for project teams, college clubs and agencies, with a manager view.
- Gemini Flash keeps cost per extraction very low, so the free tier stays sustainable.

## 5. Competitors and alternatives

| Product | What it does | Gap |
|---|---|---|
| Sol | Proactive Gmail commitment agent | Gmail only, US-first, invite-only |
| Inbox Zero (open source, AGPL-3.0) | AI email assistant: reply tracking, AI rules, drafts | Focused on inbox cleanup, not a promise tracker. Email only. |
| Todoist / Google Tasks | Manual to-do lists | No AI extraction, needs manual entry |
| Gmail "Help me write" | AI drafting | Doesn't know *what* you promised |

## 6. Open-source reference

- **Repository:** github.com/elie222/inbox-zero
- **License:** GNU Affero General Public License v3.0 (AGPL-3.0)
- **What I learned from it:** reply tracking ("emails you need to reply to"), plain-English AI rules, pre-drafted replies, and keeping the human in control.
- **Code reuse:** none. Vaada AI is written from scratch and released under MIT.

## 7. What Vaada AI builds (original product)

1. Multi-source capture: email, WhatsApp, meeting notes.
2. Gemini structured extraction with timezone-aware deadline resolution.
3. A promise dashboard with urgency buckets.
4. An action agent using Gemini **function calling** across 4 tools.
5. An editable approval queue, with one-click handoff to Gmail / Google Calendar / `.ics` / `.md`.
6. An AI daily brief.
