# Project memory

## Product intent & audience

- Premium automobile dealership website for **Dan'alo Automobile Ltd.**, Katampe, Kubwa Express Road, Abuja, Nigeria.
- Slogan: "Your comfort is our commitment!" · WhatsApp: 07062077362 (wa.me/2347062077362) · CAC: RC 1710993.
- Business phone lines (clickable `tel:` links on Contact page and Footer): +234 803 848 4763, +234 806 415 1758, +234 805 112 4117.
- Audience: buyers of luxury/pre-owned vehicles; buy, sell, and swap flows.
- Must have a distinct visual identity — explicitly must not look like a rebranded copy of the predecessor site (D'NERO).

## Brand personality & voice

- Premium automotive editorial: confident, refined, understated luxury rather than flashy.
- Voice warm but high-end, echoing the comfort/commitment slogan.

## Visual design & UX direction

- Palette (named Tailwind ramps): warm ivory backgrounds, deep forest green primary, muted bronze accent. All D'NERO hex codes eliminated.
- Typography: Playfair Display (display headings) + Inter (body), wired into theme.
- Cinematic full-bleed hero with slow-reveal animation; editorial, gallery-first vehicle detail pages; refined price formatting (currently suppressed — see decisions).
- Contact info grouped into distinct labeled cards (WhatsApp separate from Telephone); footer contact column mirrors the same details.
- Temporary typographic "D" monogram favicon in place — official Dan'alo logo still pending and must not be invented.
- Social-sharing graphic (`public/images/danalo-social-preview.jpg`, 1200×630 JPEG) wired into Open Graph/Twitter metadata with image dimensions.
- Footer includes exact attribution: "Designed by Zarkode Digital Solutions", linking to https://zarkode.com.ng/ in a new tab (secure `rel` attributes).
- Footer category links intentionally point only to the full catalogue (no body-type filtering implied).

## Decisions, constraints & rationale

- Stack: Vite 7 + React 18 + TypeScript, Tailwind 3.4, React Router 6 SPA, lucide-react icons; `@supabase/supabase-js` installed but intentionally unused.
- Pages: Home, Cars listing, Car detail, About, Contact, 404; contact form submits via WhatsApp deep link for now.
- Contact details centralized in `src/config/site.ts`; social metadata driven from there.
- No `og:url` or production domain invented — relative paths used until domain confirmed.
- **Catalogue rewritten (current version):** 29 user-uploaded photographs in `/public/images/vehicles/` (WA00xx files, no exact duplicates by hash) form 23 unique neutral listings (Vehicle #001–#023); six photos grouped into five galleries on clear visual evidence:
  - #001: WA0006+WA0007 · #011: WA0054+WA0066 · #015: WA0080+WA0082 · #021: WA0094+WA0097+WA0099 · #022: WA0095+WA0096
  - All other photos are separate listings (conservative grouping; do not merge further without user confirmation).
- All external/Pexels vehicle placeholders, invented prices, specs, and body-type filters removed. Vehicles identified by neutral references only (no invented makes/models).
- Homepage shows first 15 listings; Browse Cars shows all 23. WhatsApp enquiry buttons use 07062077362 with the vehicle reference pre-filled in the message.
- Changed files: catalogue data, vehicle cards, detail pages, gallery, search, homepage, SEO metadata, sitemap, footer, helper files.
- Lint, typecheck, and production build all pass. No deploy or push performed.
- Database-backed enquiries deferred pending user approval.

## Open questions & assumptions

- Awaiting official Dan'alo logo; photography now supplied (29 photos in use).
- Real vehicle details (makes, models, years, prices, specs) not yet supplied — neutral references used until confirmed by user.
- Vehicle photo reusability rights unconfirmed.
- Dan'alo domain/hosting unknown; sitemap.xml and social metadata use relative paths until confirmed.
- Social links for Dan'alo not yet supplied.
- Long-term inventory data source (Supabase vs. static data file) and contact-form backend to be decided.