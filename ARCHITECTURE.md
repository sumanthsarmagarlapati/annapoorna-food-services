# Annapoorna Frontend — Enterprise Architecture Guide

This is the **engineering contract** for building the Annapoorna frontend as a modular,
enterprise-grade React app that a **Django REST** backend drops straight into. Read this
together with `DESIGN-SPEC.md` (visual contract). This file governs *structure*; that one
governs *pixels*.

> Rule: **feature-based modular architecture, API-isolated, typed contracts.** Every screen
> consumes data only through a typed service layer so the backend can be wired in without
> touching UI components. Port visuals from `public/designs/*` exactly (see DESIGN-SPEC.md).

---

## 1. Stack

- **Vite + React 18** (already scaffolded). Recommend migrating to **TypeScript** (`.tsx`) for enterprise-grade contracts. JS is acceptable but TS is strongly preferred.
- **Routing:** React Router v6 (data routers / lazy routes).
- **Server state:** TanStack Query (`@tanstack/react-query`) — caching, retries, loading/error.
- **Client state:** Zustand (cart, auth/role, veg-nonveg mode, UI). Avoid Redux unless needed.
- **HTTP:** Axios instance with interceptors (auth token, error normalization).
- **Forms:** React Hook Form + Zod (schema validation mirrors backend serializers).
- **Styling:** CSS Modules or vanilla-extract with design tokens as CSS variables (from DESIGN-SPEC.md). No Tailwind unless the team prefers it; if used, encode the tokens in the theme.
- **Icons:** `@phosphor-icons/react`.
- **Testing:** Vitest + React Testing Library; Playwright for e2e (optional).

---

## 2. Folder structure (feature-based, enterprise)

```
frontend/
├─ public/
│  └─ designs/                 # reference designs (source of truth visuals) — keep
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx                  # router shell only
│  ├─ app/
│  │  ├─ router.tsx            # route table, lazy imports, guards
│  │  ├─ providers.tsx         # QueryClientProvider, Theme, Auth, ErrorBoundary
│  │  └─ queryClient.ts
│  ├─ config/
│  │  └─ env.ts                # reads import.meta.env (API_BASE_URL, etc.)
│  ├─ design-system/           # ← the reusable UI kit (matches Design System.dc.html)
│  │  ├─ tokens.css            # CSS vars: colors, fonts, radii, spacing (from DESIGN-SPEC)
│  │  ├─ theme.ts              # JS token export mirroring tokens.css
│  │  ├─ Button/ Input/ Select/ Chip/ Badge/ VegMark/ QtyStepper/
│  │  ├─ Card/ Modal/ Drawer/ Toast/ Accordion/ Tabs/ Table/ Stat/
│  │  └─ index.ts              # barrel export
│  ├─ components/              # shared cross-feature composites
│  │  ├─ layout/ (StoreHeader, StoreFooter, AdminSidebar, AdminTopbar)
│  │  └─ feedback/ (EmptyState, Spinner, ErrorState)
│  ├─ features/                # ← one folder per business domain
│  │  ├─ catalog/              # products, categories, product card, PDP
│  │  ├─ cart/                 # cart store, drawer, cart page
│  │  ├─ checkout/             # multi-step checkout
│  │  ├─ kitchens/             # kitchens directory + partner kitchens slider
│  │  ├─ auth/                 # login/register, session, role
│  │  ├─ account/             # customer account
│  │  ├─ home/                 # storefront homepage composition
│  │  ├─ admin-dashboard/
│  │  ├─ admin-products/
│  │  ├─ admin-orders/         # orders + tracking + issue resolution
│  │  ├─ admin-vendors/        # vendors & kitchens, per-vendor console
│  │  ├─ admin-marketing/      # banners, festivals, discounts
│  │  ├─ vendor-portal/        # provider (limited-access) dashboard, support, profile
│  │  └─ ...
│  ├─ services/                # ← API LAYER (the only place that talks to Django)
│  │  ├─ http.ts               # axios instance + interceptors
│  │  ├─ endpoints.ts          # central URL map: /api/products, /api/orders, ...
│  │  ├─ catalog.api.ts        # getProducts(), getProduct(id), ...
│  │  ├─ orders.api.ts  cart.api.ts  vendors.api.ts  auth.api.ts  ...
│  │  └─ index.ts
│  ├─ types/                   # ← shared domain types (mirror DRF serializers)
│  │  ├─ product.ts order.ts vendor.ts user.ts cart.ts api.ts (Paginated<T>, ApiError)
│  ├─ hooks/                   # useProducts(), useCart(), useOrder(id) (wrap React Query)
│  ├─ store/                   # zustand slices: cartStore, authStore, uiStore (mode)
│  ├─ lib/                     # utils: currency(₹), date, validators (zod schemas)
│  └─ mocks/                   # MSW handlers + fixtures (dev before backend exists)
└─ DESIGN-SPEC.md  ARCHITECTURE.md
```

Each **feature** folder is self-contained:
```
features/admin-orders/
├─ pages/OrdersPage.tsx OrderTrackingDrawer.tsx
├─ components/OrderRow.tsx StatusPill.tsx Timeline.tsx VendorCoordCard.tsx
├─ hooks/useOrders.ts useOrder.ts useAdvanceOrder.ts
├─ api/orders.api.ts          # or import from src/services
├─ types.ts
└─ index.ts                   # public surface of the feature
```

Import rules: features may import from `design-system`, `components`, `services`, `types`,
`hooks`, `lib`. Features must **not** import from each other's internals — only via their
`index.ts`. UI components must **never** call `axios`/`fetch` directly — only via hooks → services.

---

## 3. API isolation (so backend "just drops in")

- All network access lives in `src/services/*.api.ts`. Components call **hooks**, hooks call **services**, services call the **axios instance**.
- `endpoints.ts` is the single URL map. Example:
  ```ts
  export const endpoints = {
    products: '/api/products/',
    product: (id: string) => `/api/products/${id}/`,
    orders: '/api/orders/',
    order: (id: string) => `/api/orders/${id}/`,
    vendors: '/api/vendors/',
    cart: '/api/cart/',
    auth: { login: '/api/auth/login/', me: '/api/auth/me/' },
  } as const
  ```
- `http.ts` axios instance: `baseURL = import.meta.env.VITE_API_BASE_URL`, attaches auth
  token, normalizes errors to a typed `ApiError`, handles 401 → refresh/logout.
- **Types mirror DRF serializers.** Keep `types/*.ts` aligned field-for-field with the Django
  serializers so the contract is explicit. Use `Paginated<T>` for DRF pagination
  (`{ count, next, previous, results }`).
- **MSW mocks** in `src/mocks` return data shaped exactly like the real API, so the whole UI
  is buildable/testable before Django exists. Switching to the real backend = turn MSW off +
  set `VITE_API_BASE_URL`. No component changes.

Env files:
```
.env.development   VITE_API_BASE_URL=/api        # via vite proxy → Django :8000
.env.production    VITE_API_BASE_URL=https://api.annapoorna.example
```

---

## 4. Domain model (entities the backend will expose)

Keep these as `types/` and align with Django models/serializers:

- **Product**: id, name, slug, sub, category, vegType('veg'|'nonveg'), prices{250g,500g,1kg},
  mrp?, stock, badge('Bestseller'|'New'|null), labels[], supplier(internal), vendorId?,
  rating, reviewsCount, images[], status(published).
- **Category**: id, name, slug, icon, count, vegType.
- **Vendor/Kitchen**: id, name, city, type('veg'|'nonveg'), spec, rating, years, commissionPct,
  sales, payoutDue, bank, payUpi, notifyEmail, promoted, status, quality[], videoUrl, story.
- **Order**: id, code(#AP-…), customer{name,phone,city,address}, lines[{product,weight,qty,price}],
  total, status('Pending'|'Packing'|'Shipped'|'Delivered'), type('veg'|'nonveg'),
  vendorId?, courier, awb, eta, timeline[{label,time,done}], issue?{type,note,open,raised}.
- **CartLine / Cart**, **User**{id,name,email,role('owner'|'vendor'|'customer'),vendorId?},
  **Banner**, **Festival**, **Addon**, **Discount**, **Review**, **PromotionRequest**,
  **SupportTicket**.

Suggested DRF endpoints: `products`, `categories`, `vendors`, `vendors/{id}/items`,
`orders` (+ `orders/{id}/advance`, `orders/{id}/issue`), `cart`, `checkout`, `auth/*`,
`banners`, `festivals`, `addons`, `discounts`, `reviews`, `promotion-requests`,
`support-tickets`, `dashboard/metrics`, `vendor/{id}/metrics`.

---

## 5. Auth & roles (matches the role-based admin)

- Roles: **owner** (full admin), **vendor** (limited: own kitchen only), **customer** (store).
- `authStore` holds session + role + vendorId. Route guards:
  - `/admin/*` → owner only.
  - `/portal/*` (vendor portal) → vendor; data auto-scoped to `vendorId` server-side AND in queries.
  - Vendor must never be able to query other kitchens — enforce on backend, reflect in UI.
- Use JWT (SimpleJWT) or session auth; the axios interceptor handles it.

---

## 6. Routing map

```
/                       store home
/c/:category            collection
/p/:slug                product detail
/cart  /checkout  /account  /about  /gifts  /kitchens
/login
/admin                  owner dashboard
/admin/products /admin/orders /admin/vendors /admin/marketing /admin/settings ...
/portal                 vendor dashboard (limited)
/portal/products /portal/orders /portal/profile /portal/support
```
Lazy-load each route. Wrap admin/portal in role guards.

---

## 7. Definition of done (per screen)

1. Visual: pixel-matches `public/designs/*` (DESIGN-SPEC.md). 2. Uses design-system components +
tokens (no ad-hoc hex). 3. Data via hook → service (no fetch in components). 4. Loading / empty /
error states. 5. Types align with API contract. 6. Works against MSW mock AND real API unchanged.
7. Role-guarded where relevant. 8. Accessible (labels, focus, ≥44px targets). 9. Unit test for logic.

---

## 8. Build order (recommended)

1. `design-system/tokens.css` + theme, then core primitives (Button, Input, Card, Badge, VegMark, Chip, QtyStepper, Modal, Drawer, Toast).
2. `services/http.ts`, `endpoints.ts`, `types/*`, MSW mocks.
3. Layout shells (StoreHeader/Footer, AdminSidebar/Topbar).
4. Catalog feature (ProductCard → grid → PDP) — highest reuse.
5. Cart + Checkout. 6. Home composition. 7. Kitchens. 8. Auth/account.
9. Admin: dashboard → products → orders/tracking → vendors → marketing → settings.
10. Vendor portal (dashboard, products scoped, support, profile).

One screen per task. Diff against the embedded design. Port, don't redesign.
