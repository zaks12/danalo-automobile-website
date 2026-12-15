# AUTOVANT MOTORS — Premium Car Dealership Website

A complete, production-quality frontend for a premium automotive dealership. Built as a reusable commercial website template.

**Tagline:** _Find Your Next Drive._
**Location:** Abuja, Nigeria
**Currency:** Nigerian Naira (₦)

---

## Tech Stack

- React 18 + TypeScript
- Vite 7
- Tailwind CSS 3
- React Router 6
- Lucide React (icons)

No backend, database, or authentication is included in this phase. All data is local sample data.

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The site will be available at the URL Vite prints (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Output is written to `dist/`.

### Preview the production build locally

```bash
npm run preview
```

### Type checking

```bash
npm run typecheck
```

---

## Project Structure

```
src/
  components/
    layout/          Navbar, Footer
    vehicles/        VehicleCard, VehicleGrid, VehicleFilters,
                     VehicleGallery, VehicleSpecifications, VehicleSearch
    common/          Breadcrumbs, ContactForm, EmptyState,
                     NotFoundPage, ScrollToTop, SectionHeading,
                     WhatsAppButton
  pages/             HomePage, CarsPage, CarDetailPage,
                     AboutPage, ContactPage
  data/              vehicles.ts (sample dataset + category cards),
                     vehicleHelpers.ts (query/filter helpers)
  config/            site.ts (central dealership configuration)
  types/             vehicle.ts (Vehicle model and enums)
  utils/             format.ts (price, mileage, WhatsApp helpers)
  App.tsx            Router, layout, page meta management
  main.tsx           Entry point
```

---

## Routes

| Route          | Page              |
| -------------- | ----------------- |
| `/`            | Home              |
| `/cars`        | Vehicle inventory |
| `/cars/:slug`  | Vehicle details   |
| `/about`       | About             |
| `/contact`     | Contact           |

All routes work when opened directly. A Netlify `_redirects` file (`public/_redirects`) provides SPA fallback for deployment.

---

## Changing Dealership Branding

All branding and contact settings live in **`src/config/site.ts`**:

- Dealership name and tagline
- Location and address
- WhatsApp number (placeholder)
- Telephone number (placeholder)
- Email address (placeholder)
- Business hours
- Social links
- Currency symbol and locale
- Developer credit (footer link to the agency that built the site)

Replace the placeholder values with real dealership details before going live.

### Configuring WhatsApp

Set `siteConfig.contact.whatsapp` to the international format of your number (without `+` or spaces). Example: `2348012345678`. All WhatsApp buttons across the site will use this number automatically.

---

## Replacing Demonstration Vehicles

All vehicle data is in **`src/data/vehicles.ts`**. Each vehicle follows the `Vehicle` interface defined in `src/types/vehicle.ts`.

To add or edit a vehicle, modify the `vehicles` array. Ensure:

- `slug` is unique across all vehicles
- `images` array contains valid image URLs
- `type` matches one of: `SUV`, `Sedan`, `Coupe`, `Truck`, `Hatchback`, `Luxury`
- `featured` and `latestArrival` flags control homepage sections

The `vehicleTypeCategories` array in the same file controls the "Browse by Vehicle Type" section on the homepage.

---

## Features

- Homepage with hero, search panel, trust indicators, featured vehicles, browse-by-type, why-choose-us, how-it-works, latest arrivals, and CTA
- Vehicle inventory with combined filtering (make, model, price, year, type, transmission, fuel, condition, mileage), sorting, search, and URL-synced filters
- Vehicle detail pages with gallery, specifications, features, WhatsApp enquiry, related vehicles, and not-found handling
- About page with philosophy, principles, and buying journey
- Contact page with WhatsApp, phone, email, location, hours, and a validated enquiry form
- Responsive navigation with mobile drawer
- Favourite button on vehicle cards
- SEO meta tags per route
- Accessible markup, keyboard focus indicators, semantic HTML

### Frontend-Only Features

The following are **frontend demonstrations** and do not persist or send data:

- The contact form validates input and opens WhatsApp with the enquiry details pre-filled. It does not store or email the message.
- Favourites are stored in component state only and reset on page reload.
- All vehicle listings, prices, and contact details are demonstration content.

---

## Connecting to Supabase (Future Phase)

This project is structured so a backend can be added without rewriting the frontend:

1. **Vehicle data:** Replace the static `vehicles` array and helper functions in `src/data/` with Supabase queries. The `Vehicle` interface in `src/types/vehicle.ts` can map directly to a database table.
2. **Contact form:** Wire the form submission in `src/components/common/ContactForm.tsx` to a Supabase table or edge function.
3. **Favourites:** Move favourite state to a Supabase table linked to user accounts.
4. **Auth:** Add Supabase email/password auth for an admin dashboard.

Keep `src/config/site.ts` for non-secret configuration. Never place Supabase service-role keys or other secrets in frontend environment variables — use the anon key for client-side access and edge functions for privileged operations.

---

## Important Notes

- All contact details (phone, email, address) are **placeholders** and must be replaced before live use.
- All vehicle listings, prices, and dealership information are **demonstration content**.
- Vehicle images are sourced from Pexels (license-free stock photography) and should be replaced with real dealership photography before production use.

---

## Deploying to Netlify

This project is configured for Netlify deployment out of the box.

| Setting              | Value              |
| -------------------- | ------------------ |
| **Build command**    | `npm run build`    |
| **Publish directory**| `dist`             |
| **Node version**     | 18 or higher       |

The `public/_redirects` file contains `/* /index.html 200`, which ensures all client-side routes (`/cars`, `/about`, `/contact`, `/cars/:slug`) resolve correctly when visited directly or refreshed. No additional redirect rules are needed.
