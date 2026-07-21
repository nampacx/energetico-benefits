# Energetico Benefits

A React + Vite + Tailwind CSS frontend demo for a benefits/discounts platform.

## Roles

| Role | Capabilities |
|---|---|
| **Admin** | Manage users (add, activate/deactivate, delete, assign roles), manage all discount content |
| **Publisher** | Create / edit / deactivate own discounts (including from the discount detail page) |
| **User** | Browse all discounts with search & filter, view discount details |

Every role edits its own profile from a popup opened by clicking the avatar in the top bar.

## Features

- **Discount detail page** – click any discount card (image or title) to open a full detail view with an image gallery, full description, publisher info, and validity dates. Publishers get an inline **Edit** action on their own discounts.
- **Profile popup** – profile editing lives in a modal triggered from the navbar avatar, not a separate page.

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
public/
  energetico.jpg # brand image (logo + favicon)
src/
  components/
    admin/       # UserManagement, ContentManagement
    publisher/   # PublisherDiscountFeed
    user/        # UserDiscountFeed
    shared/      # DiscountCard, DiscountDetail, DiscountForm, ProfileEditor, ProfileModal
    layout/      # Navbar, Sidebar
  context/       # AppContext (global state)
  data/          # mockData.js
  pages/         # LoginPage, AdminPage, PublisherPage, UserPage
```