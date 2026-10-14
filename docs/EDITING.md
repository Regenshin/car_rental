# drive.ja Editing Documentation

This guide explains how to take the project from a fresh checkout to a customized, deployable car-rental site.

## 1. First-time setup

Run:

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

In `.env.local`, set:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
```

The Vercel project already provides the connected Supabase variables in preview environments. Use the Variables panel when adding values outside the local project.

## 2. How the app is organized

Next.js App Router maps folders to URLs:

- `app/page.tsx` → `/`
- `app/fleet/page.tsx` → `/fleet`
- `app/about/page.tsx` → `/about`
- `app/testimonials/page.tsx` → `/testimonials`
- `app/contact/page.tsx` → `/contact`

`app/layout.tsx` wraps every route with the shared `SiteNav`, global styles, metadata, and analytics. This is why the navigation stays mounted while route content changes.

## 3. Navigation changes

Open `components/site-nav.tsx`.

The `links` array controls the desktop and mobile navigation:

```ts
const links = [
  ['Home', '/'],
  ['Fleet', '/fleet'],
  ['About', '/about'],
]
```

Add a link by adding a label/path pair and creating the corresponding page folder. Remove a link from this array to remove it from both nav layouts. Keep navigation items as `next/link` links for client-side transitions.

Do not add `pathname === '/'` to the shared nav if you want the nav visible on the home page. The current conditional controls whether the home page uses its own hero header or the global header.

## 4. Creating a new page

Create `app/promotions/page.tsx`:

```tsx
import { SiteNav, PageTransition } from '@/components/site-nav'

export default function PromotionsPage() {
  return (
    <main>
      <PageTransition>
        <section className="shell py-20">
          <p className="eyebrow">drive.ja</p>
          <h1 className="display-heading">Promotions</h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Add your page content here.
          </p>
        </section>
      </PageTransition>
    </main>
  )
}
```

Then add `['Promotions', '/promotions']` to the `links` array.

## 5. Editing cars

The public inventory belongs in Supabase table `public.cars`. Important fields are:

- `brand`, `model`, `year`
- `category`, `seats`, `transmission`, `fuel`
- `price_per_day_jmd`
- `image_url`, `featured`, `available`

Use optimized landscape images and keep image URLs stable. The interface expects JMD integer prices and formats them using `Intl.NumberFormat('en-JM')`.

User listings are inserted into `public.car_submissions`. A submission must be verified before it becomes public inventory. Keep the status values exactly as `pending`, `approved`, or `rejected`.

## 6. Rental flow

The booking flow should stay simple:

1. User selects a car.
2. User chooses number of days.
3. UI calculates the JMD estimate.
4. User chooses a parish and dependent town.
5. User accepts the same-condition/damage agreement.
6. Payment remains simulation mode.
7. The completion state confirms the rental.

When integrating payments, never trust a browser total. Query the current car price server-side and recalculate `price_per_day_jmd * days` before creating a payment.

## 7. Authentication and Google

Supabase Auth is accessed through `lib/supabase/client.ts`. The callback route is `app/auth/callback/route.ts`.

Email/password users provide a phone number. For Google users, collect the phone number after OAuth returns and save it in `profiles`. Never put a service role key in a browser component.

When changing auth behavior:

- Keep the redirect URL pointed at `/auth/callback`.
- Keep generic login error messages so the UI does not reveal whether an email exists.
- Require verified/authenticated users before inserting rentals or car submissions.
- Preserve Row Level Security policies.

## 8. Supabase data and security

Tables and policies are created by the approved Supabase SQL setup. If you change a table:

1. Update the schema through the Supabase SQL tool.
2. Enable RLS on every exposed table.
3. Add policies for the exact ownership rules.
4. Verify required columns and defaults before inserts.
5. Test the affected flow while signed in and signed out.

Never expose `SUPABASE_SERVICE_ROLE_KEY` to the client.

## 9. Styling and interaction

Global styling lives in `app/globals.css`.

- Design tokens are declared near the top of the file.
- `.shell` controls the shared content width.
- `.display-heading` controls large headings.
- `.button-primary`, `.button-secondary`, and `.icon-button` control actions.
- The global `:is(a, button, [role="button"])` hover rule provides the glow interaction.
- `.page-transition` provides the content transition between routes.
- `.rim-wheel`, `.rim-spokes`, and `.rim-hub` create the wheel logo.

Prefer semantic tokens such as `bg-background`, `text-muted-foreground`, and `border-border` instead of introducing one-off colors.

## 10. Images and carousels

Use real, licensed image URLs or local assets in `public/`. For a local image, add it under `public/images/` and reference it as `/images/name.jpg`. Every meaningful image needs descriptive `alt` text.

Keep carousels keyboard-friendly, include visible previous/next controls, and do not hide essential information behind motion.

## 11. Environment variables and API integrations

`.env.example` is the template for future services. Add variable names there without committing secret values. Use `NEXT_PUBLIC_` only for values that are safe to expose to the browser.

For a new API:

1. Add its variable name to `.env.example`.
2. Add the value in local `.env.local` or Vercel project variables.
3. Put secret calls in a route handler/server action.
4. Validate request input and handle provider errors.
5. Update this document with setup and failure behavior.

## 12. Validation before shipping

Run:

```bash
pnpm build
```

Then test in the preview:

- Home, Fleet, About, Testimonials, and Contact navigation.
- Desktop and mobile navigation.
- Booking total changes when day count changes.
- Parish selection changes the town list.
- Agreement blocks completion until accepted.
- Auth entry points and callback route.
- Car submission validation and pending status.
- Hover glow and wheel logo visibility.

## 13. Deployment

Use the Vercel Publish flow. Confirm all Supabase environment variables exist in the target environment and that auth redirect URLs include the deployed domain. Never commit `.env.local`, database passwords, or service-role keys.
