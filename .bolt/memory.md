# Project memory

## Product intent & audience

- Premium automobile dealership website for **Dan'alo Automobile Ltd.**, Katampe, Kubwa Express Road, Abuja, Nigeria.
- Slogan: "Your comfort is our commitment!" · WhatsApp: 07062077362 (wa.me/2347062077362) · CAC: RC 1710993.
- Business phone lines (all confirmed, clickable `tel:` links on Contact page and Footer): +234 803 848 4763, +234 806 415 1758, +234 805 112 4117.
- Audience: buyers of luxury/pre-owned vehicles (current inventory: Mercedes GLE/GLE 53 AMG/C450, Toyota Camry/Highlander, Lexus ES 350); buy, sell, and swap flows.
- Must have a distinct visual identity — explicitly must not look like a rebranded copy of the predecessor site (D'NERO).

## Brand personality & voice

- Premium automotive editorial: confident, refined, understated luxury rather than flashy.
- Voice warm but high-end, echoing the comfort/commitment slogan.

## Visual design & UX direction

- Palette (named Tailwind ramps): warm ivory backgrounds, deep forest green primary, muted bronze accent. All D'NERO hex codes eliminated.
- Typography: Playfair Display (display headings) + Inter (body), wired into theme.
- Cinematic full-bleed hero with slow-reveal animation; editorial, gallery-first vehicle detail pages; refined price formatting and per-vehicle feature lists.
- Contact info grouped into distinct labeled cards (WhatsApp separate from Telephone); footer contact column mirrors the same details.
- Temporary typographic "D" monogram favicon in place — official Dan'alo logo still pending and must not be invented.
- Imagery uses royalty-free stock placeholders with a visible notice that inventory entries are samples pending confirmed photos.
- Social-sharing graphic (`public/images/danalo-social-preview.jpg`, 1200×630 JPEG) uses forest green/ivory/bronze with automotive imagery; wired into Open Graph/Twitter metadata with image dimensions.
- Footer includes exact attribution: "Designed by Zarkode Digital Solutions", linking to https://zarkode.com.ng/ in a new tab (secure `rel` attributes).

## Decisions, constraints & rationale

- Stack: Vite 7 + React 18 + TypeScript, Tailwind 3.4, React Router 6 SPA, lucide-react icons; `@supabase/supabase-js` installed but intentionally unused in Phase 1.
- Pages: Home, Cars listing, Car detail (slug-based), About, Contact, 404; contact form submits via WhatsApp deep link for now.
- Contact details centralized in a single business config file (`src/config/site.ts`) so future updates need only one change; social metadata also driven from here.
- Route-level SEO metadata aligned to Dan'alo branding so it does not override the new social image; no `og:url` or production domain invented — relative paths used until domain confirmed.
- All Bolt.new social-preview references removed; temporary image-generation helper script (`scripts-social-preview.cjs`) deleted after producing the final asset.
- Phase 1 complete: production build and typecheck pass; no D'NERO references remain (code, metadata, pages); old branding assets, founder story, prior contact info, and domain references all removed.
- Phase 2 (Version 6) social/meta task complete: production build and typecheck pass with no errors. No deploy or push performed.
- 8 vehicle photos in `/public/images/vehicles/` reused; category tiles use Pexels hotlinks.
- Database-backed enquiries deferred pending user approval.

## Open questions & assumptions

- Awaiting official Dan'alo logo and real vehicle photography.
- Vehicle photo reusability rights unconfirmed; confirmed inventory pending.
- Dan'alo domain/hosting unknown; sitemap.xml and social metadata use relative paths until confirmed.
- Social links for Dan'alo not yet supplied.
- Long-term inventory data source (Supabase vs. static `vehicles.ts`) and contact-form backend to be decided in Phase 2.