# MERCURY APPARELS

A premium, responsive website and lightweight CMS for a denim-first garment manufacturer. It includes a complete public website, a protected admin dashboard, editable site content, product management, enquiry management and image uploads.

The project runs immediately in **local demo mode** with no account or paid service. Connect **Supabase** when you are ready for live data, secure admin login and cloud image storage. The production build is ready for **Cloudflare Pages**.

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3
- React Router 7
- Supabase (optional): Postgres, Auth and Storage
- Lucide icons
- No paid APIs, templates or UI kits

## What is included

### Public website

- `/` — premium homepage with hero, collection preview, capabilities, process, quality, gallery and bulk-order CTA
- `/about` — company story, values and placeholders
- `/manufacturing` — capabilities, fabric and production positioning
- `/products` — filterable, searchable product collection
- `/products/:slug` — product detail with gallery, construction details and enquiry CTA
- `/production-process` — step-by-step production journey
- `/quality-control` — quality checkpoints and inspection philosophy
- `/gallery` — filterable image gallery with lightbox
- `/bulk-orders` — detailed enquiry form with product prefilling
- `/contact` — contact details, FAQs, map placeholder and message form
- 404 page

Every page has title, description, Open Graph, Twitter, canonical and robots metadata. Product pages also emit Product structured data.

### Admin dashboard

- `/admin/login`
- `/admin` — dashboard overview
- `/admin/products` — search, filter, publish, feature and delete products
- `/admin/products/new` and `/admin/products/:id/edit` — product editor with image and gallery uploads
- `/admin/enquiries` — expandable enquiries, statuses, search, filter and CSV export
- `/admin/content` — edit hero, about, manufacturing, quality, gallery, contact, social and SEO content
- `/admin/media` — reusable media library with copyable URLs

### Data modes

**Demo mode (default)** — products, content, enquiries, auth and media are stored in the browser's `localStorage`. This is for previewing and testing only.

**Supabase mode** — activated automatically when both environment variables are present. Uses Postgres, Supabase Auth and Supabase Storage.

## Quick start

Requirements: Node.js 20 or newer and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

### Demo admin login

```text
Email:    admin@mercuryapparels.com
Password: mercury123
```

The login page also has a **Fill demo details** button. Changes made in demo mode stay in that browser. Clear the site's local storage to reset the demo data.

## Connect Supabase (live mode)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the entire contents of [`supabase/schema.sql`](supabase/schema.sql). This creates:
   - `products`
   - `enquiries`
   - `site_content`
   - `admin_users` and the `is_admin()` allow-list
   - row-level security policies
   - the public `site-media` storage bucket and its policies
3. In **Authentication → Users**, create your admin user with an email and password. Confirm the user if required.
4. Register that user as an admin by running this in the SQL Editor, replacing the email:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'you@example.com'
   on conflict do nothing;
   ```

   Only users listed in `public.admin_users` can manage products, enquiries, content or media.

5. In **Authentication → Providers → Email**, **disable public sign-ups** after creating your admin user.
6. In **Project Settings → API**, copy:
   - Project URL
   - `anon` public key
7. Add them to `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

8. Restart `npm run dev` and sign in with the admin user you created.

> Only use the Supabase `anon` public key in the frontend. Never expose the `service_role` key.

### Enquiries and email

Enquiries are saved to Supabase and appear in `/admin/enquiries`, where they can be reviewed, updated and exported as CSV. The project does not send automatic email notifications. Add an Edge Function or transactional email provider later if you want email alerts.

## Supabase notes

- Run the schema on a fresh project. It is written to be safe to re-run for the included policies, tables and bucket.
- The admin user must be created in Supabase Auth and added to `public.admin_users`; the app has no public registration screen.
- Admin writes are checked against the allow-list function `public.is_admin()`, not merely "any signed-in user". Keep public sign-ups disabled as an extra layer.
- The free Supabase tier can pause inactive projects. Open the dashboard to resume before a launch or demo.
- Uploaded images are resized client-side to a maximum width of 1800px and converted to WebP where the browser supports it.
- Demo-mode uploads are stored as data URLs in `localStorage`; use Supabase for real image storage.

## Edit content and replace placeholders

Sign in and open **Site content**. Content is grouped into:

- Brand and logo
- Homepage hero and introduction
- Company facts
- About page
- Manufacturing page
- Quality page
- Contact and social links
- SEO defaults
- Gallery

Fields that still need real company information are intentionally obvious. Many show a visible hint on the public site, for example `[Add company address]`. Replace all such values before launch, including:

- Company address, phone, email and working hours
- Factory capacity, machinery and certifications
- Client names, worker numbers or other operational claims
- Map URL and social profiles
- Logo and all photography

Do not invent certifications, client names, capacity or machinery. Use verifiable company information only.

The demo photography is sourced from Unsplash and included locally in `public/images/`. Replace it with your own licensed product and factory photography before a commercial launch. Update the logo, favicon, social sharing image and product images as well.

## Deploy to Cloudflare Pages

### Git-connected deployment (recommended)

1. Push the project to a Git repository.
2. In Cloudflare Pages, create a project and connect the repository.
3. Use these build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: 20 or newer
4. Add environment variables for Production and Preview:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy. Vite environment variables are baked in at build time, so redeploy after changing them.

### Direct upload

```bash
npm run build
npx wrangler pages deploy dist --project-name mercury-apparels
```

`wrangler.toml` is included with the Pages output directory configured. Authenticate Wrangler first if needed.

### Included deployment files

- `public/_redirects` — sends all routes to `index.html` for client-side routing
- `public/_headers` — asset caching and basic security headers
- `public/robots.txt` — blocks `/admin` from indexing
- `public/sitemap.xml` — public page sitemap

After connecting a custom domain, replace `https://your-domain.com` in:

- `public/robots.txt`
- `public/sitemap.xml`
- `index.html` if you add absolute Open Graph URLs manually

Add new product URLs to the sitemap when products are published, or generate a dynamic sitemap later.

## Testing and checks

```bash
npm run typecheck
npm run build
```

The production build must pass both before deployment.

### Browser smoke test

Start the dev server, then in a second terminal:

```bash
npm run dev
npm run test:smoke
```

The smoke test uses the locally installed Google Chrome. Set `CHROME_PATH` if Chrome or Chromium is elsewhere, and `BASE_URL` to test another URL.

It checks:

- All public routes
- No horizontal overflow at 390px, 768px, 1024px and 1440px
- No broken images
- No console errors, page errors or failed local requests
- Admin login with demo credentials
- Every admin section
- Contact enquiry submission and visibility in admin
- Product creation and rendering on the public product page

The test writes `smoke-*.png` screenshots in the project root. They are ignored by Git.

## Project structure

```text
public/                 static assets, images, redirects, headers, sitemap
scripts/smoke-test.mjs  browser smoke test
src/
  components/
    admin/              admin UI and image uploader
    forms/              enquiry form
    home/               homepage sections
    layout/             navbar, footer, public layout
    products/           product card
    ui/                 shared UI primitives
  context/              site content and auth providers
  hooks/                product data hook
  lib/                  API, types, seed data, SEO, utilities
  pages/
    admin/              protected dashboard pages
    ...                 public pages
  App.tsx               routes and providers
  main.tsx              React entry
  index.css             Tailwind layers and design system
supabase/schema.sql     database, RLS and storage setup
wrangler.toml           Cloudflare Pages configuration
```

## Launch checklist

- [ ] Run `supabase/schema.sql` on the live Supabase project
- [ ] Create the admin user, add them to `public.admin_users`, and disable public sign-ups
- [ ] Add production environment variables to Cloudflare Pages
- [ ] Replace every placeholder in **Site content**
- [ ] Replace the demo Unsplash photography and logo
- [ ] Add real product records and images
- [ ] Update `robots.txt` and `sitemap.xml` with the custom domain
- [ ] Test both enquiry forms and confirm submissions in the admin
- [ ] Run `npm run typecheck`, `npm run build` and `npm run test:smoke`
- [ ] Add privacy and terms pages if required for your market
- [ ] Confirm email notifications if you need them outside the dashboard
