# Wanderluster

A tour booking frontend for curated European trips, built with React 19 and TypeScript.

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
| `npm run lint` | ESLint |
| `npm run build` | Type-check and production build |

### Using the Spring backend

Create `.env.local` with `VITE_ENABLE_MOCKS=false`; Vite then proxies `/api` to `localhost:8080`. The backend must provide:

| Endpoint | Body | Returns |
| --- | --- | --- |
| `GET /api/tours`, `GET /api/tours/:id` | | `Tour[]`, `Tour` |
| `POST /api/bookings` | `BookingRequest` with `tourId` | `Booking` |
| `POST /api/auth/login`, `POST /api/auth/register` | see `src/features/auth/schema.ts` | `{ name, email }` |

Types are in `src/types/index.ts`.

## Structure

```
src/
  app/         routes and root layout
  features/    tours, booking, auth: API hooks, schemas and components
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
- **Tests render the real routes** and mock only the network.
