# PGN Website

Website for Phi Gamma Nu, built with Next.js and Supabase.

## Prerequisites

- **Node.js 22 or newer** (check with `node -v`)
- **npm** (comes with Node)
- **Access to the team's Supabase project**: ask a maintainer to invite you. You'll copy the project URL and publishable key from it.

## Run locally

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/pgnbetapi/website.git
   cd website
   npm install
   ```

2. Create your environment file:
   ```bash
   cp .env.example .env.local
   ```

3. Open `.env.local` (on macOS: `open -e .env.local`) and fill in the two values. Find them in the Supabase dashboard under **Project Settings → API Keys**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<project URL>
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable key>
   ```
   Use no quotes and no spaces around `=`. Never commit `.env.local` (it's gitignored), and never use the secret / `service_role` key here.

4. Start the dev server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000). You should see the starter page. Sign up at `/auth/sign-up` to confirm the Supabase connection works.

## Committee sheet (Google Sheets)

The `/committees` page reads the committee sheet through a read-only Google service account. The key stays on the server.

1. In Google Cloud, enable the **Google Sheets API** and create a service account with a JSON key.
2. Share the committee sheet with the service account's email as **Viewer**.
3. Add these to `.env.local` (see `.env.example` for the format): `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `COMMITTEE_SHEET_ID`, `COMMITTEE_SHEET_RANGE`.
4. Restart `npm run dev`, sign in, and open `/committees`.

Never commit the key file or put these values in a `NEXT_PUBLIC_` variable. In Vercel, add the same four variables under Project Settings → Environment Variables.
