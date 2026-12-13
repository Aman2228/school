# Admissions Tracker v2 (Live Web-Synced & Ranked)

A free, mobile-first **Global & Indian B-School Admissions Tracker** hosted on GitHub Pages with **live internet browsing, autonomous school discovery, and credibility/popularity rankings**.

## What's Inside v2
- **63 Ranked Schools & 118+ Programs** (27 Indian + 36 Abroad): covers M7 Deferred MBAs (HBS 2+2, Stanford GSB, Wharton, MIT Sloan, Columbia, Kellogg, Booth, Yale Silver Scholars), FT Global Top MiM & Finance (St. Gallen SIM #1, HEC Paris, INSEAD, LBS, Oxford Saïd, Cambridge Judge, LSE, ESCP, ESSEC, Bocconi, Imperial, WHU, Mannheim, NUS, NTU, SMU), and India's Tier-1/Tier-2 elite (IIM A/B/C/L/K/I/Mumbai/Shillong, ISB PGP YL, FMS Delhi, XLRI, SPJIMR, IIFT, IIT Delhi DMS, IIT Bombay SJMSOM, JBIMS, MDI, TISS, SIBM, SCMHRD, BITSoM, MICA, NMIMS).
- **Credibility & Popularity Ranking**: Every school is scored (`1–100`) and tiered (`S-Tier`, `Tier 1`, `Tier 2`, `Tier 3`) with transparent ranking citations (FT, QS, NIRF, M7, Triple Crown accreditations). Sort by **Top Ranked** or **Soonest Deadline**, and filter by **India vs. Abroad**.
- **Engine 1 — Nightly + On-Demand Live Web Sync (100% Free on GitHub Actions)**:
  - `.github/workflows/sync-web.yml` runs `scripts/sync-web.mjs` every night at **2:00 AM IST** (and on-demand via `Run workflow`) using **Gemini 2.5 Flash + live Google Search grounding**.
  - Pass 1 verifies unverified/stale 2026–2027 deadlines against official school websites (never invents dates).
  - Pass 2 autonomously searches the live web for high-credibility Indian & abroad B-schools not yet in your catalog and adds them automatically.
  - Updates `public/live-data.json` and automatically republishes your live GitHub Pages site (`gh-pages` branch).
- **Engine 2 — Instant In-App Web Search (Optional Supabase Edge Function)**:
  - `supabase/functions/web-research/index.ts` lets you type any school name inside the app's **Data Admin** page to search the live web and add it immediately.

## 60-Second Setup for Live Web Browsing (Free)
1. Get a free API key from **Google AI Studio**: https://aistudio.google.com/apikey
2. In your GitHub repo (`Settings → Secrets and variables → Actions → New repository secret`), add:
   - Name: `GEMINI_API_KEY`
   - Secret: *(paste your AI Studio key)*
3. Go to **Actions → Live Web Sync & Auto-Discovery → Run workflow** to trigger your first live web sync immediately (or wait for the 2:00 AM IST nightly run).
4. Under **Settings → Pages**, make sure **Source** is set to **Deploy from a branch** → Branch **`gh-pages`** / **`(root)`**.

## Optional: Supabase Cloud Sync + In-App Instant Web Search + Daily Email Digest
1. Run `supabase/migrations/001_initial_schema.sql` and `supabase/migrations/003_ranking_and_live_sync.sql` in the Supabase SQL Editor.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as GitHub Repository Secrets.
3. Deploy the live web search function:
   ```bash
   supabase secrets set GEMINI_API_KEY=your_key
   supabase functions deploy web-research
   ```
