# Wanderluster

A tour booking frontend for curated European trips, built with React 19, TypeScript and Three.js. The home page flies between tour routes on an interactive 3D globe, and each tour page flies from city to city as you scroll its itinerary.

## Run it

```bash
npm install
npm run dev
```

No backend is needed: with `VITE_ENABLE_MOCKS=true` (the default in `.env`), Mock Service Worker answers API requests in the browser. Accounts and bookings are simulated.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm test` | Unit and integration tests |
| `npm run test:e2e` | Browser tests against the production build (first run `npx playwright install --only-shell chromium`) |
| `npm run lint` | ESLint |
| `npm run build` | Type-check and production build |
| `npm run generate:land` | Rebuild the land dots for the globe and the card maps from Natural Earth data |

### Using the Spring backend

Create `.env.local` with `VITE_ENABLE_MOCKS=false`; Vite then proxies `/api` to `localhost:8080`. The backend must provide:

| Endpoint | Body | Returns |
| --- | --- | --- |
| `GET /api/tours`, `GET /api/tours/:id` | | `Tour[]`, `Tour` |
| `POST /api/bookings` | `BookingRequest` with `tourId` | `Booking` |
| `POST /api/auth/login`, `POST /api/auth/register` | see `src/features/auth/schema.ts` | `{ name, email }` |

Types are in `src/types/index.ts`.

## CI and deployment

GitHub Actions runs lint, unit tests, browser tests and the build on every pull request and on `master` (`.github/workflows/ci.yml`).

The site is static and set up for Vercel (`vercel.json`): import the repository there, no extra settings needed. The committed `.env` keeps the deployed site in demo mode. To use a real API, set `VITE_ENABLE_MOCKS=false` and `VITE_API_BASE_URL` in the Vercel project; that API must allow requests from the site's domain.

## Structure

```
src/
  app/         routes and root layout
  features/    tours, itinerary, booking, auth, globe: API hooks, schemas and components
  pages/       one component per route
  components/  shared UI
  lib/         API client, query client, shared validation
  mocks/       MSW handlers and tour data, used by the demo and the tests
```

## Decisions

- **TanStack Query** owns server data, so pages do not copy it into local state.
- **Filters live in the URL**, so a filtered list survives a refresh and can be shared.
- **React Hook Form and Zod** give each form one schema for both validation and types.
- **Native `<dialog>`** provides focus trapping, Escape and focus return without a library.
- **The globe is optional.** Three.js loads in its own chunk; without WebGL it is never downloaded, the hero shows a photo and the itinerary a plain list. Rendering stops off screen, and reduced motion gets a still globe.
- **Tour cards draw their route on a flat SVG map** made from the same coastlines as the globe, so the list does not depend on Three.js.
- **City actions exist outside the canvas**, so keyboard and screen reader users can do everything the globe offers.
- **Tests render the real routes** and mock only the network. Playwright then covers what jsdom cannot: the globe, scrolling, dialogs, mobile layout and real photos.
