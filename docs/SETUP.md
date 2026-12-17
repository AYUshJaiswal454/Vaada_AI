# Setup and Deployment Guide (≈ 45 minutes)

Do these steps in order. Never paste your keys anywhere except `.env.local` and Vercel.

## Step 1: Supabase (database + login), 10 min
1. Go to https://supabase.com → **Start your project** → sign in with GitHub.
2. **New project**: name `vaada-ai`, set a DB password (save it), region **South Asia (Mumbai)** → Create. Wait about 2 minutes.
3. Left menu → **SQL Editor** → **New query** → paste everything from `supabase/schema.sql` → **Run**. You should see "Success. No rows returned".
4. Left menu → **Authentication** → **Sign In / Providers** → **Email** → turn **OFF "Confirm email"** → Save. (This lets sign-up log in instantly, which makes the demo easy.)
5. **Project Settings** (gear) → **API** (or "Data API" / "API Keys"). Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Step 2: Gemini API key, 3 min
1. Go to https://aistudio.google.com/apikey → **Create API key**.
2. Copy it → `GEMINI_API_KEY`.

## Step 3: Run locally, 5 min
```bash
cd "Vaada AI"
npm install
cp .env.example .env.local
# open .env.local and paste your 3 values
npm run dev
```
Open http://localhost:3000 → **Open app** → **Create an account** → on the dashboard click **Load sample** → **Find my promises** → **⚡ Let Vaada do it** → approve.

## Step 4: Push to GitHub, 5 min
1. On GitHub create a **public** repo named `vaada-ai` (no README, no license, since we already have them).
2. In the project folder:
```bash
git init
git add .
git commit -m "Vaada AI: AI agent that keeps your promises"
git branch -M main
git remote add origin https://github.com/AYUshJaiswal454/Vaada_AI.git
git push -u origin main
```
Check that `.env.local` is **not** on GitHub (`.gitignore` already excludes it).

## Step 5: Deploy on Vercel, 10 min
1. https://vercel.com → **Add New → Project** → import `vaada-ai`.
2. Before clicking Deploy, open **Environment Variables** and add all 3:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
3. **Deploy**. You get a URL like `vaada-ai.vercel.app`.
4. Optional: Vercel → Project → **Settings → Domains** → add `vaada.ayushjaiswal.online`. Vercel shows a CNAME record. In Hostinger DNS add **CNAME**, name `vaada`, value `cname.vercel-dns.com`.
5. Supabase → Authentication → **URL Configuration** → set **Site URL** to your live URL.

## Step 6: Connect to your portfolio (20 marks!), 10 min
Add a project card on **ayushjaiswal.online** with:
- Title: **Vaada AI: AI agent that keeps your promises**
- One line: "Finds promises in emails/WhatsApp/meeting notes and drafts the follow-up with Gemini function calling."
- Buttons: **Live demo** → your Vercel URL, **GitHub** → repo link, **Video** → YouTube link
- Tags: Next.js · Supabase · Gemini · AI Agent

## Step 7: Finish the README
Replace `YOUR-VERCEL-URL` and `YOUR-VIDEO-ID` in `README.md`. Add 3 screenshots to `docs/screenshots/` named `landing.png`, `dashboard.png`, `approval.png`. Commit and push again.

## Troubleshooting
| Error | Fix |
|---|---|
| "Supabase env vars are missing" | Env variables not set. Add them in Vercel, then **Redeploy**. |
| "GEMINI_API_KEY is not set" | Add the key in Vercel env, then redeploy. |
| Gemini says the model is not found | Add env `GEMINI_MODEL=gemini-3.5-flash-lite` (or another model listed in AI Studio) and redeploy. |
| "relation commitments does not exist" | You didn't run `supabase/schema.sql`. Run it in SQL Editor. |
| Sign up says "check your email" | Turn off **Confirm email** (Step 1.4), or confirm via the email. |
| "Invalid login credentials" | Wrong password, or the email isn't confirmed yet. |
