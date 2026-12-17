import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <>
      <div className="container">
        <nav className="nav">
          <Logo />
          <div className="row">
            <a className="btn btn-ghost btn-sm" href="https://github.com/AYUshJaiswal454/Vaada_AI" target="_blank" rel="noreferrer">GitHub</a>
            <Link className="btn btn-primary btn-sm" href="/login">Open app</Link>
          </div>
        </nav>

        <section className="hero">
          <span className="pill">
            <b>New</b> AI agent that keeps your word for you
          </span>
          <h1>
            Never break a <em>vaada</em> again.
          </h1>
          <p className="lead">
            &ldquo;I&rsquo;ll send it by Friday.&rdquo; &ldquo;Let me set up a call.&rdquo; Vaada AI finds the promises you make in
            emails, WhatsApp chats and meeting notes, then drafts the follow-up work and waits for your approval.
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link className="btn btn-primary btn-lg" href="/login">Catch my promises →</Link>
            <a className="btn btn-lg" href="#how">How it works</a>
          </div>

          <div className="hero-demo">
            <div className="demo-box">
              <div className="tag">WhatsApp · Project group</div>
              <div className="muted">Riya: Ayush can you share the slides?</div>
              <div>
                Ayush: Yes <mark>I&rsquo;ll send the final deck by tomorrow evening</mark> 👍
              </div>
              <div className="muted">Riya: Also we need a review call</div>
              <div>
                Ayush: <mark>I&rsquo;ll set up a call on Friday</mark>
              </div>
            </div>
            <div className="demo-arrow">→</div>
            <div className="demo-box">
              <div className="tag">Vaada AI found 2 promises</div>
              <div style={{ marginBottom: 8 }}>
                <span className="chip amber">Due in 26 h</span> <b>Send final deck to Riya</b>
                <div className="dim" style={{ fontSize: 13 }}>✉️ Email drafted · waiting for approval</div>
              </div>
              <div>
                <span className="chip blue">Fri</span> <b>Set up review call</b>
                <div className="dim" style={{ fontSize: 13 }}>📅 Calendar invite ready · waiting for approval</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <h2>How it works</h2>
          <p className="sub">An AI agent in three steps: detect, act, approve. Nothing is ever sent without your click.</p>
          <div className="grid-3">
            <div className="card step">
              <div className="step-num">01</div>
              <h3>Paste anything</h3>
              <p className="muted">Email threads, WhatsApp exports or meeting notes. Gemini reads them and pulls out only the promises <i>you</i> made, with who, what and when.</p>
            </div>
            <div className="card step">
              <div className="step-num">02</div>
              <h3>The agent does the work</h3>
              <p className="muted">For each promise the agent picks a tool (email, calendar invite, document draft or reminder) and prepares it using function calling.</p>
            </div>
            <div className="card step">
              <div className="step-num">03</div>
              <h3>You approve</h3>
              <p className="muted">Review and edit in the approval queue. One click opens it in Gmail or Google Calendar. Track pending, due-soon and overdue promises.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Inspired by Sol, built for India</h2>
          <p className="sub">
            Sol (Sol Foundry) raised $4M in Sept 2026 from General Catalyst, Nexus and Kunal Shah to build proactive AI for email
            commitments. Vaada AI takes the idea further for Indian students, freelancers and small teams.
          </p>
          <div className="card" style={{ padding: 0, overflow: "auto" }}>
            <table className="compare">
              <thead>
                <tr><th>Feature</th><th>Sol</th><th>Vaada AI</th></tr>
              </thead>
              <tbody>
                <tr><td>Sources</td><td>Gmail only</td><td>Email, WhatsApp chats, meeting notes</td></tr>
                <tr><td>Access</td><td>Invite-only waitlist, US-first</td><td>Open sign-up, free</td></tr>
                <tr><td>Human approval before acting</td><td>Yes</td><td>Yes, with editable drafts</td></tr>
                <tr><td>Deadline tracking</td><td>—</td><td>Pending / due soon / overdue dashboard</td></tr>
                <tr><td>Daily AI brief</td><td>—</td><td>Yes</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <footer className="footer row wrap">
          <span>© 2026 Vaada AI · Built by Ayush Kumar for Assignment 8 (AI-Powered Startup Replication Challenge)</span>
          <span className="spacer" />
          <a href="https://ayushjaiswal.online" target="_blank" rel="noreferrer">ayushjaiswal.online</a>
        </footer>
      </div>
    </>
  );
}
