# Energetico Benefits

A React + Vite + Tailwind CSS frontend demo for a benefits/discounts platform.

## Roles

| Role | Capabilities |
|---|---|
| **Admin** | Manage users (add, activate/deactivate, delete, assign roles), manage all discount content |
| **Publisher** | Manage business profile, create / edit / deactivate own discounts |
| **User** | Browse all discounts with search & filter, manage personal profile |

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router v6**
- Frontend-only demo (no backend required)

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Project Structure

```
src/
  components/
    admin/       # UserManagement, ContentManagement
    publisher/   # PublisherDiscountFeed
    user/        # UserDiscountFeed
    shared/      # DiscountCard, DiscountForm, ProfileEditor
    layout/      # Navbar, Sidebar
  context/       # AppContext (global state)
  data/          # mockData.js
  pages/         # LoginPage, AdminPage, PublisherPage, UserPage
```