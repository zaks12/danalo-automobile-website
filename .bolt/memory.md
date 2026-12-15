# Project memory

## Product intent & audience

- Premium automobile dealership website for **Dan'alo Automobile Ltd.**, Katampe, Kubwa Express Road, Abuja, Nigeria.
- Slogan: "Your comfort is our commitment!" · WhatsApp: 07062077362 · CAC: RC 1710993.
- Audience: buyers of luxury/pre-owned vehicles (current inventory: Mercedes GLE/GLE 53 AMG/C450, Toyota Camry/Highlander, Lexus ES 350); likely buy, sell, and swap flows.
- Must have a distinct visual identity — explicitly must not look like a rebranded copy of the predecessor site (D'NERO).

## Brand personality & voice

- Premium automotive editorial: confident, refined, understated luxury rather than flashy.
- Slogan emphasizes comfort and commitment — voice should feel warm but high-end.

## Visual design & UX direction

- Palette: elegant ivory backgrounds (≈ #F5F1E8 range), deep forest green primary, subtle muted bronze accents.
- Typography: serif display face for headlines (e.g. Playfair Display or Cormorant) paired with a clean sans body (e.g. Inter). No brand fonts currently loaded.
- Cinematic vehicle photography; full-bleed hero with slow reveal animations.
- Editorial vehicle presentation: gallery-first detail pages, refined price formatting, per-vehicle feature lists.
- Define colors/fonts as named ramps in Tailwind config; eliminate scattered inline hex codes (current ad-hoc: charcoal #101010/#181818, gold #D6A52A etc. — D'NERO identity to be fully replaced).
- New typographic "Dan'alo" wordmark/favicon to replace all D'NERO logo assets.

## Decisions, constraints & rationale

- Stack: Vite 7 + React 18 + TypeScript, Tailwind 3.4 (config currently empty), React Router 6 SPA, lucide-react icons; `@supabase/supabase-js` installed but unused.
- Pages: Home, Cars listing, Car detail (slug-based), About, Contact, 404; components for vehicle cards/filters/gallery/grid/search/specs, contact form (front-end only, doesn't send), WhatsApp button, breadcrumbs, SEO/meta manager.
- No code edits, installs, deploys, or pushes allowed in the analysis phase — report-only turn.
- D'NERO references requiring replacement: index.html (title/meta/OG/favicon/old domain URLs), site config (founder, RC 7960386, Gwarinpa, phones, email, WhatsApp, social links), App.tsx SEO blocks, vehicles.ts descriptions, About page founder story + CEO photos, Home hero/video ("dnero-lexus-promo.mp4"), sitemap.xml.
- Asset status: 8 vehicle photos in `/public/images/vehicles/` reusable; D'NERO logo, CEO portraits, and promo video not reusable. Category tiles use Pexels hotlinks.
- Planned sequence agreed in principle: start with design foundation (Tailwind theme, fonts, brand config), then content/de- branding, then persistence via Supabase for inventory + enquiries.
- User's global instructions in `.bolt/prompt` apply; not restated here.

## Open questions & assumptions

- Assumed vehicle photos are Dan'alo's own or licensed — confirm reusability rights.
- New brand assets (logo file, photography) not yet provided; wordmark is a placeholder direction.
- Domain/hosting for Dan'alo unknown (old sitemap points to dneromotors.com.ng).
- Whether contact form should send via Supabase, WhatsApp deep link, or email — undecided.
- Social links for Dan'alo not yet supplied.
- Inventory data source long-term (Supabase vs. static `vehicles.ts`) to be confirmed.