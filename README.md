# Annapoorna Food Services — Frontend

Vite + React 18 + TypeScript enterprise frontend for the Annapoorna customer store,
super-admin console, and vendor portal — split by route and role guard, not separate apps.
High-fidelity reference designs live in `public/designs/` and render as scaled iframes
while native React screens are built one at a time.

---

## Run

```bash
npm install
npm run dev
```

Opens at **http://localhost:9193**

---

## Routes

| URL | What you see |
|---|---|
| `/` | **Intro gate** — "Which kitchen are you visiting?" Veg / Non-Veg choice, 10 s auto-redirect. First real React screen. |
| `/store` | Customer storefront design frame (scaled to fill any screen) |
| `/admin` | Super-admin console design frame |
| `/design` | Design system reference |
| `/mobile` | Mobile screens reference |
| `/product-card` | Product card component reference |

---

## Stack

| Concern | Library |
|---|---|
| Framework | Vite + React 18 + TypeScript |
| Routing | React Router v6 |
| Server state | TanStack Query |
| Client state | Zustand (cart, auth, veg/non-veg mode, UI) |
| HTTP | Axios + interceptors |
| Forms | React Hook Form + Zod |
| Icons | @phosphor-icons/react |
| API mocking | MSW (Mock Service Worker) |
| Styling | CSS Modules + CSS custom properties (tokens.css) |

---

## Folder structure

```
src/
├─ main.tsx                    # Bootstrap — starts MSW then mounts React
├─ App.tsx                     # Route table only
├─ App.css                     # Global reset + body defaults
├─ vite-env.d.ts               # Vite + seed file type declarations
│
├─ app/
│  └─ queryClient.ts           # TanStack Query client
│
├─ config/
│  └─ env.ts                   # VITE_API_BASE_URL, isDev, isProd
│
├─ design-system/
│  ├─ tokens.css               # ← all CSS custom properties (exact hex from DESIGN-SPEC.md)
│  ├─ theme.ts                 # JS token export (same values)
│  └─ index.ts
│
├─ features/                   # One folder per business domain
│  ├─ home/
│  │  ├─ IntroGate.tsx         # ← first native React screen (live)
│  │  └─ IntroGate.module.css
│  ├─ catalog/                 # products, categories, product card, PDP
│  ├─ cart/                    # cart store, drawer, cart page
│  ├─ checkout/
│  ├─ kitchens/
│  ├─ auth/
│  ├─ account/
│  ├─ admin-dashboard/
│  ├─ admin-products/
│  ├─ admin-orders/
│  ├─ admin-vendors/
│  ├─ admin-marketing/
│  └─ vendor-portal/
│
├─ services/                   # Only place that talks to the API
│  ├─ http.ts                  # Axios instance + auth interceptor + error normalisation
│  ├─ endpoints.ts             # Central URL map
│  ├─ catalog.api.ts
│  ├─ orders.api.ts
│  ├─ cart.api.ts
│  ├─ vendors.api.ts
│  └─ auth.api.ts
│
├─ types/                      # Domain types mirroring DRF serializers
│  ├─ api.ts                   # Paginated<T>, ApiError
│  ├─ product.ts
│  ├─ order.ts
│  ├─ vendor.ts
│  ├─ user.ts
│  └─ cart.ts
│
├─ store/                      # Zustand slices
│  ├─ cartStore.ts             # Cart lines, totals, shipping, persist
│  ├─ authStore.ts             # Session, JWT token, role, vendorId
│  └─ uiStore.ts               # veg/nonveg mode, cart drawer, introSeen
│
├─ hooks/
│  ├─ useProducts.ts           # useProducts, useProduct, useCategories
│  ├─ useCart.ts
│  └─ useOrder.ts              # useOrders, useOrder, useAdvanceOrder, useResolveIssue
│
├─ lib/
│  ├─ currency.ts              # formatINR, formatINRCompact, savings
│  ├─ date.ts                  # countdown, formatDate
│  └─ validators.ts            # Zod schemas (addressSchema, loginSchema)
│
├─ mocks/
│  ├─ browser.ts               # MSW worker setup
│  └─ handlers.ts              # Handlers for every API endpoint, all backed by seed data
│
├─ components/
│  ├─ layout/                  # StoreHeader, StoreFooter, AdminSidebar, AdminTopbar (to build)
│  └─ feedback/                # EmptyState, Spinner, ErrorState (to build)
│
└─ seed/
   ├─ store.seed.js            # Products, categories, kitchens, combos, testimonials, carts…
   └─ admin.seed.js            # Orders, vendors, dashboard KPIs, banners, vendor portal…

public/
└─ designs/                    # Reference design files — DO NOT rename
   ├─ Annapoorna Store.dc.html
   ├─ Annapoorna Admin.dc.html
   ├─ Design System.dc.html
   ├─ Mobile Screens.dc.html
   ├─ Product Card.dc.html
   ├─ support.js
   └─ assets/logo-seal.jpeg    # Brand seal — "HYGIENE AND TASTY"
```

---

## API mocking (MSW)

MSW starts automatically in development (`npm run dev`).
Every API endpoint is handled in `src/mocks/handlers.ts` using data from `src/seed/`.
The UI is fully functional before a Django backend exists.

To switch to the real backend:
1. Set `VITE_API_BASE_URL` in `.env.development` (or uncomment the Vite proxy in `vite.config.js`).
2. Turn MSW off — remove the `prepare()` block in `main.tsx` (or set `VITE_MSW=false`).
3. No component changes needed — components call hooks → hooks call services → services call the Axios instance.

---

## Design tokens

All visual values are defined once in `src/design-system/tokens.css` as CSS custom properties,
sourced verbatim from `DESIGN-SPEC.md`. Never use ad-hoc hex values in components.

Key tokens:

```css
--color-maroon:        #7A1F2B   /* primary buttons, headings */
--color-maroon-deep:   #5E141F   /* hover, footer, announcement bar */
--color-turmeric:      #E1A83A   /* accent, prices, gold CTAs */
--color-cream-canvas:  #FAF4E8   /* page background */
--color-forest:        #2F5A3A   /* veg dot, success */
--color-chilli:        #C0463A   /* non-veg dot, errors */
--color-ink:           #2A1A12   /* headings, primary text */
--font-display:        'Newsreader', serif
--font-ui:             'Hanken Grotesk', sans-serif
--radius-card:         16px
--radius-btn:          10px
--radius-pill:         999px
```

---

## Auth & roles

| Role | Access |
|---|---|
| `owner` | Full super-admin (`/admin/*`) |
| `vendor` | Own kitchen only (`/portal/*`) |
| `customer` | Store (`/`, `/store/*`) |

Role is stored in `authStore`. Route guards enforce access. Vendor queries are scoped
server-side to `vendorId` — a vendor can never see another kitchen's data.

---

## Build order (screens to build)

Follow `CLAUDE-CODE-PROMPTS.md` in order:

1. **Done** — Enterprise scaffold, tokens, MSW, types, services, stores, hooks
2. **Done** — Intro gate (`/`)
3. Design system primitives — Button, Input, Card, Badge, VegMark, Chip, QtyStepper…
4. Catalog + Product Card
5. Cart + Checkout
6. Store home + Kitchens + veg/non-veg mode
7. Admin shell + Dashboard
8. Admin: Products, Orders/Tracking, Vendors
9. Admin: Marketing, Settings + Vendor portal
10. Backend integration (swap MSW → Django REST)

---

## Connecting Django

```env
# .env.development
VITE_API_BASE_URL=/api          # proxied to Django :8000 via vite.config.js
```

Uncomment the proxy block in `vite.config.js`:
```js
proxy: { '/api': { target: 'http://127.0.0.1:8000', changeOrigin: true } }
```

For production: `npm run build` → serve `dist/` with `VITE_API_BASE_URL` pointing at the live API.

---

## Brand

- **Maroon** `#7A1F2B` · **Turmeric** `#E1A83A` · **Cream** `#FAF4E8` · **Forest** `#2F5A3A` · **Jaggery** `#5A3A22`
- **Fonts:** Newsreader (display serif) · Hanken Grotesk (UI/body)
- **Logo:** `public/designs/assets/logo-seal.jpeg` — use this path in all components
