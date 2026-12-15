# Project memory

## Product intent & audience

- Premium automobile dealership website for **Dan'alo Automobile Ltd.**, Katampe, Kubwa Express Road, Abuja, Nigeria.
- Slogan: "Your comfort is our commitment!" · WhatsApp: 07062077362 (wa.me/2347062077362) · CAC: RC 1710993.
- Audience: buyers of luxury/pre-owned vehicles (current inventory: Mercedes GLE/GLE 53 AMG/C450, Toyota Camry/Highlander, Lexus ES 350); buy, sell, and swap flows.
- Must have a distinct visual identity — explicitly must not look like a rebranded copy of the predecessor site (D'NERO).

## Brand personality & voice

- Premium automotive editorial: confident, refined, understated luxury rather than flashy.
- Voice warm but high-end, echoing the comfort/commitment slogan.

## Visual design & UX direction

- Palette (defined as named Tailwind ramps): warm ivory backgrounds, deep forest green primary, muted bronze accent. All ad-hoc D'NERO hex codes (charcoal #101010/#181818, gold #D6A52A) eliminated.
- Typography: Playfair Display (serif display headings) + Inter (sans body); loaded and wired into theme.
- Cinematic full-bleed hero with slow-reveal animation; editorial, gallery-first vehicle detail pages; refined price formatting and per-vehicle feature lists.
- Temporary typographic "D" monogram favicon in place — official Dan'alo logo still pending and must not be invented.
- Current imagery uses royalty-free stock placeholders with a visible notice that inventory entries are samples pending confirmed photos.

## Decisions, constraints & rationale

- Stack: Vite 7 + React 18 + TypeScript, Tailwind 3.4 (theme now populated), React Router 6 SPA, lucide-react icons; `@supabase/supabase-js` installed but intentionally unused this phase (no DB work in Phase 1).
- Pages: Home, Cars listing, Car detail (slug-based), About, Contact, 404; components for cards/filters/gallery/search/specs, contact form (submits via WhatsApp deep link for now), WhatsApp button, breadcrumbs, SEO/meta manager.
- Phase 1 is **complete**: production build and typecheck pass; verified no D'NERO references remain in code, metadata, or pages.
- Phase 1 removals: D'NERO logo, 3 CEO portraits, promo video, and 8 old vehicle photos deleted; old contact info (Gwarinpa, RC 7960386, phones, email, social links), founder story, and dneromotors.com.ng domain references all removed.
- 8 vehicle photos in `/public/images/vehicles/` were reused; category tiles use Pexels hotlinks.
- Agreed sequence: Phase 1 design foundation + de-branding (done) → Phase 2 pending user approval; database-backed enquiries deferred to Phase 2.
- User's global instructions in `.bolt/prompt` apply; not restated here.

## Open questions & assumptions

- Awaiting official Dan'alo logo and real vehicle photography (stock placeholders currently in use).
- Vehicle photo reusability rights (are existing photos Dan'alo's own/licensed?) — confirmed inventory pending.
- Dan'alo domain/hosting unknown; sitemap.xml currently uses relative paths until confirmed.
- Social links for Dan'alo not yet supplied.
- Long-term inventory data source (Supabase vs. static `vehicles.ts`) and contact-form backend (Supabase vs. WhatsApp vs. email) to be decided in Phase 2.