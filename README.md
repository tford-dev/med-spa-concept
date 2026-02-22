# TF Aesthetics & Med Spa Website

Premium, conversion-focused Next.js App Router project for a Med Spa / Aesthetics clinic with strong local SEO architecture.

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Data-driven content architecture (`/lib/data`)
- JSON-LD schema on key pages

## Install & Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

## Project Structure

- `app/` - routes and page templates
- `components/` - reusable UI/layout/section/form/SEO components
- `lib/data/` - services, locations, blog posts, concerns, testimonials, membership data
- `lib/seo.ts` - metadata helper
- `lib/schema.ts` - JSON-LD generators
- `public/images/` - local placeholder assets

## Update Branding, Colors, Fonts

- Colors/theme: `tailwind.config.ts` (`extend.colors`, shadows, animations)
- Global font stacks/background: `app/globals.css`
- Site name/contact/service area: `lib/site.ts`

## Replace Images

- All production-facing images now use local assets from `public/images/`.
- Main asset folders:
  - `public/images/services/`
  - `public/images/blog/`
  - `public/images/concerns/`
  - `public/images/team/`
  - `public/images/gallery/before/` and `public/images/gallery/after/`
  - `public/images/sections/` and `public/images/brand/`
- To replace placeholders with real photography, keep file names consistent or update paths in:
  - `lib/data/services.ts`
  - `lib/data/blog.ts`
  - `lib/data/concerns.ts`
  - `lib/data/gallery.ts`
  - `lib/data/team.ts`
  - `app/membership/page.tsx`
  - `app/contact/page.tsx`
  - `components/sections/hero.tsx`

## Edit Services, Locations, Blog, Concerns

- Services and service detail pages: `lib/data/services.ts`
- City pages: `lib/data/locations.ts`
- Blog hub and article pages: `lib/data/blog.ts`
- Concern pages: `lib/data/concerns.ts`
- Testimonials and gallery: `lib/data/testimonials.ts`, `lib/data/gallery.ts`

## Forms (Current + Future Integration)

Current behavior:

- Form submissions are stored in local state and logged with `console.log`.
- Success state message: “Thank you — our team will reach out within 1 business day.”

Where forms live:

- Shared form component: `components/forms/consultation-form.tsx`
- Booking modal wrapper: `components/booking/booking-modal.tsx`

To connect real delivery later:

- Resend: send form payload to API route (`app/api/contact/route.ts`) and email clinic inbox
- Formspree: POST payload directly from client or route handler
- Zapier/Make: forward payload from API route webhook
- CRM sync (HubSpot/GoHighLevel/Salesforce): map form fields in server route

## SEO Metadata & Schema

- Base/site metadata: `app/layout.tsx`
- Per-page metadata helper: `lib/seo.ts`
- Schema generators: `lib/schema.ts`
- Robots: `app/robots.ts`
- Sitemap: `app/sitemap.ts`

## Deployment (Vercel)

1. Push repository to Git provider.
2. Import project into Vercel.
3. Set production domain (for canonical accuracy update `lib/site.ts` URL).
4. Deploy.

Post-deploy:

- submit `/sitemap.xml` in Google Search Console
- verify robots and metadata output
- replace placeholder imagery with licensed brand assets
