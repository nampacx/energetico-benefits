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

Frontend-only React SPA (React 18 + Vite + Tailwind + React Router v6). There is **no backend and no persistence** — all data lives in React state seeded from `src/data/mockData.js`, so every change is lost on page reload. Treat `mockData.js` as the single source of truth for the domain: `ROLES`, `mockUsers`, `mockDiscounts`, `CATEGORIES`, and `demoSessions`.

### State: everything flows through AppContext

`src/context/AppContext.jsx` is the entire application store. `AppProvider` holds the `currentUser`, `users`, and `discounts` arrays in `useState` and exposes all mutations (login/logout, profile, user management, discount CRUD) plus derived flags (`isAdmin`/`isPublisher`/`isUser`) and helpers (`getPublisherDiscounts`, `getActiveDiscounts`). Components read and mutate state exclusively via the `useApp()` hook — there is no other data layer, no fetching, no reducers. When adding a feature, add its state/actions here rather than lifting local state into components.

Auth is a mock: `login(role)` looks up a fixed session in `demoSessions[role]` — there are no credentials. IDs for new records are generated as `` `u${Date.now()}` `` / `` `d${Date.now()}` ``.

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
