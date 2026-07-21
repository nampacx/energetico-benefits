# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev      # Vite dev server on http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # ESLint over the whole repo
```

There is no test runner configured — `lint` and a manual `build` are the only checks.

## Architecture

React 18 SPA (Vite + Tailwind + React Router v6). The domain seed data lives in `src/data/mockData.js`: `ROLES`, `mockUsers`, `mockDiscounts`, `CATEGORIES`, and `demoSessions`.

### Data access: the `src/api/` layer

All reads/writes go through the async API in `src/api/`, never through fetch or mock data directly:

- **`api/index.js`** exposes a single `api` object (`listUsers`, `createUser`, `login`, `listDiscounts`, `createDiscount`, …). It picks the implementation once, based on the `VITE_API_BASE_URL` env var.
- **`api/client.js`** — the real HTTP implementation (`request()` fetch wrapper + Bearer `setAuthToken`). `USE_MOCK` is true when `VITE_API_BASE_URL` is unset.
- **`api/mock.js`** — an in-memory mock backend (mutable copy of the seed data, ~200ms latency, returns deep clones). Used when no base URL is configured, so the app runs with no server.

To wire a real backend: set `VITE_API_BASE_URL` (see `.env.example`) and implement the routes listed in `api/index.js` (`POST /auth/login`, `GET/POST /users`, `PATCH/DELETE /users/:id`, and the `/discounts` equivalents). Each endpoint must return the same shape the mock returns — `login` returns `{ user, token }`.

### State: everything flows through AppContext

`src/context/AppContext.jsx` is the application store and the only caller of `api`. `AppProvider` loads `users` + `discounts` once via `useEffect`, holds them (plus `currentUser`, `loading`, `error`) in `useState`, and exposes **async** mutations that call `api` then update the cache. Derived getters (`getDiscount`, `getPublisherDiscounts`, `getActiveDiscounts`) read synchronously from that cached state, so components stay simple. Read/mutate exclusively via `useApp()`; add new state/actions here. The three role pages gate their content on `loading`/`error` (see `components/shared/Loading.jsx`).

Auth is still a mock login: `login(role)` returns a fixed session for `demoSessions[role]` — no credentials. Mock IDs are `` `u${Date.now()}` `` / `` `d${Date.now()}` `` (a real backend assigns its own).

### Routing: role determines the entire app shell

`src/App.jsx` wraps everything in `BrowserRouter` → `AppProvider`. Top-level routes are role-gated: `/admin/*`, `/publisher/*`, `/user/*` each render only if `currentUser.role` matches, otherwise redirect to `/login`. Each role has one page component (`src/pages/{Admin,Publisher,User}Page.jsx`) that renders the shared `Navbar` + `Sidebar` layout and defines its own **nested** `<Routes>` with a per-role `navItems` array. So to add a screen for a role, add a `navItems` entry and a nested `<Route>` in that page — not in `App.jsx`.

### Components

- `components/admin/` — `UserManagement`, `ContentManagement` (admin sees all users/discounts)
- `components/publisher/` — `PublisherDiscountFeed` (scoped to own discounts via `getPublisherDiscounts`)
- `components/user/` — `UserDiscountFeed` (browse/search/filter active discounts)
- `components/shared/` — `DiscountCard`, `DiscountForm`, `ProfileEditor` reused across roles
- `components/layout/` — `Navbar`, `Sidebar`

### Styling

Tailwind only. Shared component classes (`.btn-primary`, `.btn-danger`, `.card`, `.input-field`, `.badge-admin`, `.badge-active`, etc.) are defined once in `src/index.css` under `@layer components` — prefer these over re-writing utility strings. Custom theme colors (`primary`, `energetico`) live in `tailwind.config.js`. Roles have a consistent color language: admin = purple, publisher = blue, user = green.
