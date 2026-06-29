# Annapoorna — Claude Code Build Prompts (synced from SYNC-CHANGES.md)

Paste these into your Claude Code terminal **in order**. One screen per task. Always
keep `DESIGN-SPEC.md` (pixels) + `ARCHITECTURE.md` (structure) as the source of truth,
and use the exact data in `src/seed/*.seed.js`.

> **Logo note (applies to every prompt):** The brand seal `public/designs/assets/logo-seal.jpeg`
> reads **"HYGIENE AND TASTY"**. Use this exact file in every component that shows the logo
> (store header, footer, admin sidebar, intro gate, mobile header). Do not substitute or cache-bust.

---

## 0 · Kickoff ✅ DONE

Enterprise structure, TypeScript, all packages, `design-system/tokens.css`,
`src/types/`, `src/services/`, `src/store/`, `src/hooks/`, `src/lib/`, MSW wired
to all seed endpoints, feature stubs — all complete. Dev server on port 9193.

---

## 1 · Design system primitives

```
Build the design-system components to match Design System.dc.html EXACTLY using tokens.css:
Button (primary maroon / gold emphasis / outline / ghost + disabled), Input, Select, Chip
(weight chips), Badge (Bestseller maroon / New gold), VegMark (veg #2F5A3A / nonveg #C0463A),
QtyStepper, Card, Modal, Drawer, Toast, Accordion, Tabs, Table, Stat. Match radius, borders,
hover states from DESIGN-SPEC.md §3-6. Add a Storybook-style preview route at /ds.

Logo: use public/designs/assets/logo-seal.jpeg ("HYGIENE AND TASTY") wherever the seal appears.
Port, don't redesign.
```

---

## 2 · Catalog + Product Card

```
Build the catalog feature. ProductCard must match Product Card.dc.html exactly (square tinted
plate + Phosphor food icon, veg/nonveg dot top-left, badge top-right, rating row, name in
Newsreader, "From ₹X", 3 weight chips, full-width maroon Add-to-cart, hover lift + quick-view).
Use products/productsNonVeg/categories from src/seed/store.seed.js via a useProducts() hook →
catalog.api.ts (MSW-backed). Then build the collection/category page (filter sidebar, sort, grid)
and the product detail page (gallery, weight variants, qty, ingredients/shelf/delivery accordions,
frequently-bought-together, related). Match Annapoorna Store.dc.html.
```

---

## 3 · Cart + Checkout

```
Build cart (Zustand cartStore seeded from seedCartVeg/seedCartNonVeg), cart drawer with
fly-to-cart + free-shipping progress (threshold ₹999, flat ₹60), cart page, and the 3-step
checkout (address → delivery → payment) — all matching Annapoorna Store.dc.html.
```

---

## 4 · Store home + kitchens + veg/nonveg mode

```
Compose the storefront homepage in the EXACT section order from DESIGN-SPEC.md §7.
Apply ALL of the following sync-changes when building:

INTRO ENTRY GATE
- "Which kitchen are you visiting?" — Veg vs Non-Veg choice cards + "skip" link.
- Auto-redirects to Veg after exactly 10 seconds if no choice made.
- Footer has a "Replay intro" link that re-shows the gate.
- Sets uiStore.mode and uiStore.introSeen.

ANNOUNCEMENT MARQUEE — mode-aware copy (maroon deep #5E141F bg).

STICKY HEADER (UPDATED NAV — sync-change applied)
- Logo: public/designs/assets/logo-seal.jpeg ("HYGIENE AND TASTY") + "Food Services" subtitle.
- Veg nav:     Pickles · Sweets · Gift Boxes · Kitchens   ← Karam & Podulu removed from nav
- Non-Veg nav: Chicken · Mutton · Seafood · Combos · Kitchens
- Right cluster: Veg|Non-Veg toggle · search · account · cart (count + fly-to-cart).
- Header turns maroon in non-veg mode.
- Mega-menu on hover for Pickles, Sweets.

HERO — 3-slide auto-rotating carousel (veg) / gradient hero (non-veg). Sankranti campaign.

CATEGORY TILES — 6 circular icon badges from seed `categories` / `categoriesNonVeg`.

QUALITY PARTNER KITCHENS SLIDER (sync-change: both modes)
- Appears in BOTH veg AND non-veg modes — filter `kitchens` by mode (kitchens[].type).
- Video-tour tile, rating, city + years, quality ticks, Featured badge.

BESTSELLERS CAROUSEL — ProductCard grid from seed `products` / `productsNonVeg`.

TRUST STRIP — Homemade / No preservatives / Hygienic / Pan-India.

FESTIVAL COUNTDOWN + GIFT COMBOS — live countdown to SANKRANTI ('2027-01-14') from seed.

NEW ARRIVALS CAROUSEL.

PROCESS/STORY BAND.

TESTIMONIALS + LIVE ORDERS FEED + ANIMATED COUNT-UP STATS
- Feed switches between liveOrdersVeg / liveOrdersNonVeg per mode.
- Count-up to stats targets on scroll.

NEWSLETTER — dark band, "10% off your first order".

FOOTER — scalloped top, mode-aware links/tagline/badge; "Replay intro" link.

KITCHENS DIRECTORY (/kitchens)
- Full-page kitchen cards from seed `kitchens`.
- Filtered by veg/nonveg mode (sync-change: shows in BOTH modes, filtered).
- Video-tour tile, rating, city, years, quality ticks, Featured/Promoted badge.

MOBILE (sync-change — apply responsive CSS alongside desktop):
- Same components; add responsive breakpoints so Home, Category, Product, Cart, Checkout,
  Intro gate, Non-Veg mode, and Kitchens all render correctly on phone viewports.
- Reference Mobile Screens.dc.html for phone-frame layouts and spacing.
- No separate mobile components — just responsive CSS on existing ones.

Use all seed data verbatim. Data via hook → service; never fetch in components.
```

---

## 5 · Admin shell + dashboard

```
Build the admin area under /admin (same project, role-guarded — owner only).
AdminSidebar (maroon #5E141F) + topbar per Annapoorna Admin.dc.html.
Logo in sidebar: public/designs/assets/logo-seal.jpeg ("HYGIENE AND TASTY").

Owner dashboard: 4 KPI cards (dashboardKpis), revenue bar chart (revenueChart, Sat=gold),
needs-attention list, recent orders table (dashboardRecentOrders), top products (dashboardTopProducts).

Role switcher in sidebar footer: Owner ↔ any partner kitchen (vendorId). Wire to authStore.
Route guards: /admin/* → owner only; /portal/* → vendor only.
```

---

## 6 · Admin products, orders/tracking, vendors

```
Build (match Annapoorna Admin.dc.html exactly, using exact seed data):

(a) PRODUCTS table + add/edit slide-over
- Table columns: Product, Category, Supplier [internal, not on store], Label, From ₹, Stock, Live toggle, edit/delete.
- Slide-over fields: image, name, category, badge, short desc, Veg/Non-Veg radio,
  weight variants (250g / 500g / 1kg pricing), stock, taste labels (tasteLabels),
  supplier select (supplierOptions), Featured toggle, Publish toggle.
- Data: adminProducts, supplierOptions, tasteLabels from admin.seed.js.

(b) ORDERS / TRACKING (sync-change: full spec)
- KPIs: Active / In transit / Open issues / Delivered.
- Table tabs including red "Issues" tab; rows show Veg/Non-Veg tag + ISSUE flag.
- "Track ›" slide-over per order:
    type + status + ETA
    Issue banner with action buttons: Mark resolved / Refund / Replace
    Live timeline (timeline steps, done/pending states)
    Courier + AWB
    Advance status button
    Vendor coordination card (WhatsApp / Call / Email) — shown for non-veg orders only
    Line items, ship-to address, total
- Data: `orders` from admin.seed.js.

(c) VENDORS & KITCHENS (sync-change: role-based provider view)
- Veg | Non-Veg toggle, list of kitchens (sales / commission / payout, active toggle, notify toggle).
- "Manage products" → per-vendor console: their items CRUD, payout account, notification email, routing note.
- Data: `vendors` from admin.seed.js.
- Owner sees all vendors; a vendor (provider role) is locked to their own kitchen only — enforce
  in both the UI (hide other kitchens) and in hook queries (scope by vendorId from authStore).
```

---

## 7 · Admin marketing + settings + vendor portal

```
Build (match Annapoorna Admin.dc.html exactly, using exact seed data):

ADMIN MARKETING + SETTINGS
- Banners & Hero: banners list (banners), toggle status, edit title/tag/CTA.
- Festivals & Add-ons: festivals list (festivals), addons list (addons).
- Discounts: discount management (stub if not in seed, but keep the nav item).
- Reviews, Customers: read-only tables from seed.
- Settings: store details, freeShippingThreshold ₹999, flatShipping ₹60, payments, GST/FSSAI
  from storeSettings in admin.seed.js.

VENDOR PORTAL (/portal — vendor role only, sync-change: full spec)
- Nav: My Kitchen (Dashboard, My Products, My Orders) + Account (Kitchen Profile, Support & Requests, Payouts & Account).
- Vendor dashboard:
    Info banner (scoped to own kitchen).
    Quick actions: Add item · Update stock · Request promotion · Upload facility tour · Support.
    Scoped KPIs: Sales / Payout due / Items / Commission.
    Half-width clickable Revenue chart → navigates to Analytics screen.
    Snapshot card.
    Payouts section + Needs-restock section.
    My items table, My recent orders table.
    Messages from Annapoorna (vendorMessages from admin.seed.js).
- Analytics screen: KPI row, big revenue-trend chart, top performers table.
- Support & Requests (sync-change: exact modal spec):
    Shows HISTORY BY DEFAULT — promotionRequests + supportTickets with status pills.
    "New request" button → opens MODAL (not page); fields: type (promotionTypes), duration
    (promotionDurations), items, details. Cancel / Submit buttons.
    "New ticket" button → opens MODAL; fields: request type (supportRequestTypes),
    priority (supportPriorities), description. Cancel / Submit buttons.
    All field options from admin.seed.js.
- Kitchen Profile: editable public page (facility video, name/city, tagline, quality highlights, story)
    + live storefront preview card on the right.
- A vendor must ONLY ever see their own kitchen — scope all queries by authStore.vendorId.
  Owner-only modules are hidden from vendor role entirely.

Logo in portal sidebar: public/designs/assets/logo-seal.jpeg ("HYGIENE AND TASTY").
```

---

## 8 · Backend integration (when Django is ready)

```
Keep all components unchanged. In services/*.api.ts swap MSW for real calls to the Django REST
endpoints in ARCHITECTURE.md §3-4. Set VITE_API_BASE_URL, enable the vite /api proxy, align
types/*.ts with the DRF serializers, and verify each screen against the original design.
```

---

### Guardrails (repeat every task)
- Port from `public/designs/*`; do not redesign, reorder, or restyle.
- Use `design-system` + `tokens.css` only — no ad-hoc hex or fonts.
- Logo is always `public/designs/assets/logo-seal.jpeg` ("HYGIENE AND TASTY").
- Data via hook → service; never fetch inside components.
- Use the exact content in `src/seed/*.seed.js`.
- One screen per task; diff against the embedded original before marking done.
- Mobile responsive CSS on every component — same component, not a duplicate.
