# drive.ja — Car rentals

A futuristic Jamaican car-rental experience built with Next.js 16, React, Tailwind CSS, and Supabase.

## Run locally from your IDE

Follow these steps from a fresh clone or downloaded project.

### 1. Install the required software

Install the following before opening the project:

- **Node.js 20.9 or newer** — verify with `node --version`.
- **pnpm 12.3.4** — install with `npm install --global pnpm@12.3.4`, then verify with `pnpm --version`.
- **Git** — only required if you are cloning the repository.
- An IDE such as **VS Code**, Cursor, WebStorm, or another editor with a built-in terminal.

If `pnpm` is unavailable after installing it, close and reopen your IDE so the terminal reloads its PATH. If `pnpm` reports a Corepack error about a missing `pnpm.cjs` file, repair the launcher with the commands in the troubleshooting section below.

### 2. Open the project in your IDE

Clone the project or open its project folder. In VS Code, use **File → Open Folder**, select the folder containing `package.json`, then open **Terminal → New Terminal**. All commands below must be run from that project folder.

To clone a Git repository:

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

If you downloaded a ZIP, extract it and open the extracted folder directly. Do not run commands from the parent Downloads folder.

### 3. Install project dependencies

Run this in the IDE terminal:

```bash
pnpm install
```

This reads `package.json` and installs the dependencies recorded in `pnpm-lock.yaml`.

### 4. Create local environment variables

The app runs in demo mode without Supabase credentials, using a sample fleet and clearly marked, non-persistent booking previews. To enable authentication and saved data, create a file named `.env.local` in the project root and add your Supabase project URL and publishable key. Do not commit `.env.local`.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
```

Use the publishable/anon key in browser code. Never put `SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY` in a `NEXT_PUBLIC_` variable or expose either key to the browser.

### 5. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Keep this terminal running while editing. Next.js will refresh the page automatically when you save changes.

Stop the server with `Ctrl+C` in the terminal.

### 6. Useful terminal commands

```bash
pnpm dev       # Start the local development server
pnpm build     # Create a production build and catch compile errors
pnpm start     # Serve the latest production build locally
pnpm install   # Install or refresh dependencies after package changes
```

If a port is already in use, start on another port with `pnpm dev -- --port 3001`, then open `http://localhost:3001`.

If `pnpm` fails with a Corepack error mentioning a missing `pnpm.cjs`, replace the broken Corepack shim with the project-pinned pnpm version:

```bash
corepack disable pnpm
npm install --global pnpm@12.3.4
pnpm --version
```

After `pnpm --version` reports `12.3.4`, return to the project folder and run `pnpm install`, then `pnpm dev`. Run each command separately.

## What is included

- Home page with featured-car carousel and rental flow
- Fleet browsing with 27 seeded vehicles
- JMD pricing and automatic multi-day totals
- Jamaican parish and town pickup selection
- Simulated payment and rental completion state
- Supabase email/password authentication and Google OAuth entry point
- User car-submission flow with verification status tracking
- Separate Fleet, About, Testimonials, and Contact routes
- Shared sticky navigation with Next.js client-side links
- Responsive dark automotive visual system with wheel logo and hover glow effects

## Run locally

Follow the steps in [Run locally from your IDE](#run-locally-from-your-ide). The project is also configured for Vercel preview environment variables. Never commit `.env.local` or secret/service-role keys.

## Project structure

```text
app/
  page.tsx                 Home and booking experience
  fleet/page.tsx           Fleet catalogue
  about/page.tsx           Company story
  testimonials/page.tsx    Customer stories
  contact/page.tsx         Contact form and support details
  auth/callback/page.tsx   Supabase OAuth/email callback
components/
  site-nav.tsx             Shared navigation and wheel logo
lib/supabase/
  client.ts                Browser Supabase client
public/                    Static assets
```

## Navigation and routing

The navigation uses `next/link`, so moving between Home, Fleet, About, Testimonials, and Contact uses Next.js client-side navigation. The shared navigation is rendered from `components/site-nav.tsx` in `app/layout.tsx`, which keeps it visible while only the route content changes.

To add a navigation item, edit the `links` array in `components/site-nav.tsx` and create a matching `app/<route>/page.tsx` file. Use an internal path such as `/fleet`, not a full URL, to preserve client-side navigation.

## Editing the experience

### Brand and navigation

- Edit the logo label, links, and account actions in `components/site-nav.tsx`.
- Edit wheel/rim styling in `app/globals.css` under `.rim-wheel`, `.rim-spokes`, and `.rim-hub`.
- Edit colors, typography, glow tokens, and global effects in `app/globals.css`.

### Home page and rental flow

- Edit hero copy, carousel content, testimonials, and booking steps in `app/page.tsx`.
- Rental totals are calculated from `price_per_day_jmd * days`.
- The agreement checkbox must be accepted before the flow can complete.
- Payment is intentionally simulated until a payment provider is connected.

### Fleet and car listings

- The initial catalogue is stored in Supabase in `public.cars`.
- The seed schema creates 27 cars with brand, model, category, seats, fuel, transmission, JMD daily price, image, and availability.
- For permanent catalogue changes, update Supabase data rather than hardcoding a second source in the UI.
- User-submitted vehicles are stored in `public.car_submissions` with `pending`, `approved`, or `rejected` verification status.

### Authentication

- Supabase Auth handles email/password sign-up and login.
- Google sign-in uses Supabase OAuth and returns through `/auth/callback`.
- The app collects a phone number during account creation; Google users are prompted to provide it in the profile flow.
- Keep `SUPABASE_SERVICE_ROLE_KEY` server-only. Do not expose it through `NEXT_PUBLIC_` variables.

## Supabase schema

The database contains:

- `profiles`: authenticated user name and phone data.
- `cars`: public rental inventory.
- `rentals`: authenticated users' booking records, pickup location, agreement, and payment status.
- `car_submissions`: authenticated user vehicle submissions awaiting review.

Row Level Security is enabled. Public visitors can read available cars; users can read and insert only their own rentals and submissions, and update only their own submission records. Verification approval should be performed by a trusted admin workflow before a submission is copied into the public inventory.

## Adding a real payment provider later

1. Keep the current booking summary and server-side price validation.
2. Add the provider's server SDK in a route handler or server action.
3. Recalculate the total from the database car price and validated day count on the server.
4. Create the payment intent/checkout session server-side.
5. Confirm payment with a webhook and update `rentals.payment_status`.
6. Use idempotency keys so retries cannot double-charge.

## Build checks

- `pnpm build` validates the Next.js production build.
- Use the Vercel preview to test navigation, booking steps, auth entry points, and responsive layouts.

### GitHub Pages deployment

The GitHub Pages workflow builds a static site and does not require repository variables. Without Supabase configuration, the app uses demo mode with a sample fleet and non-persistent booking previews. To enable authentication and saved data, set these repository variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

Add them under **Settings → Secrets and variables → Actions → Variables**. These `NEXT_PUBLIC_` values are included in the public site bundle; use only the Supabase project URL and publishable/anon key, never a secret or service-role key.

In Supabase Auth URL Configuration, allow the deployed Pages URL with `/auth/callback` as a redirect URL. Re-run the Pages workflow after changing repository variables, because the values are embedded when the static site is built.

For a full editing walkthrough, see [`docs/EDITING.md`](docs/EDITING.md).

## License

Private project. Add your chosen license before public distribution.
