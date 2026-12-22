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
