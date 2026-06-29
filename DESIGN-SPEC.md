# Annapoorna — Design Spec (single source of truth)

This file is the **contract** for building the React UI. When recreating any screen, match
the embedded designs in `public/designs/*.dc.html` exactly. **Copy values from this spec and
from the source HTML — do not invent, substitute, or "improve" anything.**

> Golden rule for whoever builds this (incl. Claude Code): **Port, don't redesign.**
> Read the matching `public/designs/<Screen>.dc.html`, reuse the exact hex, font, size,
> spacing, radius, and copy. Build ONE screen per task and diff against the original.

---

## 1. Fonts

Load both via Google Fonts (already linked inside the design files):

```html
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=Hanken+Grotesk:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

- **Newsreader** (serif) — headings, prices, display. Weights used: 400, 500 (default for headings), 600. Italic used for accents.
- **Hanken Grotesk** (sans) — all UI, body, buttons, labels. Weights: 300–800 (600 labels, 700 buttons, 800 prices/CTAs).
- Monospace (`ui-monospace`) — only for token captions/placeholder labels.

Do NOT substitute Inter/Roboto/Arial. If a font fails to load, fix the load — don't swap families.

---

## 2. Color tokens (exact hex)

| Token | Hex | Use |
|---|---|---|
| Maroon — Primary | `#7A1F2B` | primary buttons, headings, brand |
| Maroon — Deep | `#5E141F` | hover/press, footer, announcement bar |
| Turmeric — Accent | `#E1A83A` | highlights, prices accent, section labels, gold CTAs |
| Turmeric — Deep | `#C8902A` | gold hover |
| Cream — Canvas | `#FAF4E8` | page background |
| Cream — Surface | `#F4EAD7` | tinted sections |
| Admin canvas | `#F6F1E7` | admin app background |
| Forest — Veg | `#2F5A3A` | veg/fresh cues, success, veg dot |
| Jaggery — Text | `#5A3A22` | body / secondary text |
| Ink — Headings | `#2A1A12` | headings, primary text |
| Chilli Red — Non-veg | `#C0463A` | non-veg cue, errors, destructive |
| Border — Tan | `#E3D6BC` | input borders, dividers |
| Border — Card | `#EADFC8` | card borders (store) / `#E6DAC2` (admin) |
| Muted text | `#9a8569` | captions, meta |
| Soft muted | `#6b5544` | paragraph secondary |
| Veg tint bg | `#EAF0E4` (border `#cdddc1`) | "Pure Veg" pills |
| Non-veg tint bg | `#FBECEA` (border `#f0cfc9`) | non-veg/issue pills |
| Gold tint bg | `#FBF3DF` (border `#ecd9a6`) | warning/pending pills |

Veg dot = `#2F5A3A`, Non-veg dot = `#C0463A`. Green & red are reserved strictly for veg/non-veg + status — never decorative.

---

## 3. Shape, spacing, motion

- **Radius:** buttons/inputs `10px`–`11px`; cards `16px`; large panels/heroes `18px`–`22px`; pills `999px`; small chips `8px`–`9px`.
- **Borders:** `1px` card borders; `1.5px` inputs, outline buttons, selected chips.
- **Card shadow (hover):** `0 16px 32px rgba(122,31,43,.12)` and lift `translateY(-5px)`; transition `.2s`.
- **Page max-width:** store `1280px` (pad `0 36px`); design system `1240px` (pad `0 48px`); header inner `1320px` (pad `0 40px`).
- **Section rhythm:** vertical gaps `64–80px` between homepage sections.
- **Hit targets:** ≥ 44px. Qty steppers 42–50px.
- **Transitions:** `.15s` color, `.2s` transform, `.35–.4s` drawers (`cubic-bezier(.3,.8,.3,1)`).

---

## 4. Buttons

- **Primary (maroon):** bg `#7A1F2B`, text `#FAF4E8`, weight 700, padding `13px 26px`, radius `10px`; hover bg `#5E141F`. Disabled bg `#EADFC8` text `#b09c7e`.
- **Emphasis (gold):** bg `#E1A83A`, text `#3a2410`, weight 800; hover `#C8902A`. (Buy now / checkout only.)
- **Outline:** transparent bg, `1.5px solid #7A1F2B`, text `#7A1F2B`, weight 700.
- **Ghost/link:** maroon text, underline offset 4px with gold underline color.
- **Weight chips:** selected = maroon bg + cream text + `1.5px #7A1F2B`; idle = white bg + `#5A3A22` + `1.5px #E3D6BC`.

## 5. Form fields

- Input: `1.5px solid #E3D6BC`, radius `9–10px`, padding `12–13px 14px`, bg `#FAF4E8` (idle) / `#fff` (active).
- Focus: border `#7A1F2B` + `outline:3px solid #E1A83A44`.
- Error: border `#C0463A`, helper text `#C0463A`.
- Label: `12px`, weight 700, color `#5A3A22`.

## 6. Veg / Non-veg mark

- FSSAI square: `border:2px solid <veg|nonveg>`, radius `3–5px`, inner dot 40–45% of box, white bg.
- "100% Pure Veg" pill: bg `#EAF0E4`, border `#cdddc1`, text `#2F5A3A`, weight 700, radius `999px`.

---

## 7. Screen inventory (what each route must contain — match order exactly)

### Storefront — `public/designs/Annapoorna Store.dc.html` (route `/`)
Sections in order:
1. **Intro entry gate** (first visit / replay) — steaming seal, "Which kitchen are you visiting?", Veg vs Non-Veg choice cards, "skip" link. Auto-redirects to Veg after **10s**. Sets mode.
2. **Announcement marquee** (maroon `#5E141F`, scrolling) — veg vs non-veg copy.
3. **Sticky header** — logo + "Food Services" subtitle; nav (Veg: Pickles, Sweets, Gift Boxes, Kitchens / Non-Veg: Chicken, Mutton, Seafood, Combos, Kitchens); right cluster: Veg|Non-Veg toggle, search, account, cart with count + fly-to-cart. Header turns maroon in non-veg mode.
4. **Mega-menu** (Pickles, Sweets) on hover.
5. **Hero** — auto-rotating 3-slide carousel (veg) / gradient hero (non-veg), Sankranti campaign, arrows + dots.
6. **Category tiles** (6, circular icon badges).
7. **Quality Partner Kitchens slider** (both modes; filtered by mode) — video-tour tile, rating, city + years, quality ticks, Featured badge.
8. **Bestsellers carousel** (Product Card).
9. **Trust strip** (Homemade / No preservatives / Hygienic / Pan-India).
10. **Festival countdown + Gift combos** (live countdown to Jan 14).
11. **New arrivals carousel.**
12. **Process/story** band.
13. **Testimonials + Live orders feed + animated count-up stats** (mode-specific feed).
14. **Newsletter** (dark band, 10% off first order).
15. **Footer** (scalloped top, mode-aware links/tagline/badge), "Replay intro".

Other store screens (in-file router): **Category/collection** (filter sidebar, sort, grid), **Product detail** (gallery, weight variants, qty, accordions, FBT, related), **Cart page**, **Checkout** (3-step: address → delivery → payment), **Account/login**, **About**, **Gift boxes**, **Kitchens directory** (rich cards).

Live interactions: mega-menu, cart drawer + fly-to-cart, weight selectors, add-to-cart toast, hero autoplay, veg/non-veg mode switch, intro gate.

### Super Admin — `public/designs/Annapoorna Admin.dc.html` (route `/admin`)
- **Sidebar** (maroon `#5E141F`) with role switcher in footer (Owner ↔ any partner kitchen).
- **Owner nav:** Dashboard, Orders(7), Products, Reviews(2), Customers, Banners & Hero, Festivals & Add-ons, Discounts, Vendors & Kitchens, Settings.
- **Owner dashboard:** 4 KPI cards (Revenue/Orders/New customers/AOV with trend pills), revenue bar chart (7 bars, Sat=gold), needs-attention list, recent orders table, top products.
- **Products:** searchable table (Product, Category, Supplier [internal, not on store], Label, From ₹, Stock, Live toggle, edit/delete) + slide-over add/edit (image, name, category, badge, short desc, **Veg/Non-Veg radio**, weight variants 250g/500g/1kg pricing, stock, taste labels, supplier select, Featured + Publish toggles).
- **Orders / tracking:** KPIs (Active/In transit/Open issues/Delivered), tabs incl. red **Issues**, table with Veg/Non-Veg tag + ISSUE flag; **Track ›** slide-over = type+status+ETA, issue banner (Mark resolved/Refund/Replace), live timeline + courier/AWB + Advance status, **vendor coordination card** (WhatsApp/Call/Email) for non-veg, items, ship-to, total.
- **Vendors & Kitchens:** Veg | Non-Veg toggle, list of kitchens (sales/commission/payout, active toggle, notify toggle), **Manage products** → per-vendor console (their items CRUD, payout account, notification email, routing note). Owner-only list; provider is locked to own kitchen.
- **Banners & Hero**, **Festivals & Add-ons**, **Discounts**, **Reviews**, **Customers**, **Settings** (store details, shipping/free-ship threshold ₹999, payments, GST/FSSAI, policies).

**Role-based (provider / limited access):**
- Nav reduced to **My Kitchen** (Dashboard, My Products, My Orders) + **Account** (Kitchen Profile, Support & Requests, Payouts & Account).
- **Vendor dashboard:** info banner, quick actions (Add item, Update stock, Request promotion, Upload facility tour, Support), scoped KPIs (Sales/Payout due/Items/Commission), **half-width clickable Revenue chart** → Analytics screen, Snapshot card, Payouts + Needs-restock, My items, My recent orders, **Messages from Annapoorna**.
- **Analytics screen:** KPI row, big revenue-trend chart, top performers table.
- **Support & Requests:** shows **history by default** (promotion requests + support tickets w/ status pills). **New request** / **New ticket** open a **modal** (Cancel/Submit) — promo form: type/duration/items/details; ticket form: request type/priority/description.
- **Kitchen Profile:** editable public page (facility video, name/city, tagline, quality highlights, story) + **live storefront preview** card.
- Provider sees only their own kitchen everywhere; owner-only modules hidden.

### Design System — `public/designs/Design System.dc.html` (route `/design`)
Cover, logo lockups, color tokens, typography, buttons & controls, pure-veg mark, form fields, iconography (Phosphor), product card (3 layouts), mood treatments, hero directions, motif & texture.

### Mobile Screens — `public/designs/Mobile Screens.dc.html` (route `/mobile`)
Phone frames on a pannable canvas: Home, Category, Product, Cart, Checkout, Menu+toast.

### Product Card — `public/designs/Product Card.dc.html` (route `/product-card`)
Reusable card: square image plate (radial tint + Phosphor food icon), veg/non-veg dot top-left, badge top-right (Bestseller maroon / New gold), rating row, name (Newsreader), sub, "From ₹X", 3 weight chips, full-width maroon Add-to-cart; hover lifts card + shows quick-view overlay.

---

## 8. Icons

Phosphor Icons (`@phosphor-icons/web`), regular weight for UI, fill for emphasis/stars. CDN:
```html
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/fill/style.css">
```
In React use `@phosphor-icons/react`. Common: shopping-bag-open (cart), magnifying-glass, user-circle, jar (pickles), cookie (sweets), fire-simple (karam), bowl-food (podulu), gift, truck, leaf, shield-check, star, storefront (kitchens).

---

## 9. Imagery

All product/hero imagery are **labeled placeholders** in the designs (striped panels / tinted plates with food icons). Replace with real top-down food photography on rustic surfaces. Keep the veg/non-veg dot, badges, and aspect ratios. The only real asset is the brand seal: `public/designs/assets/logo-seal.jpeg`.

---

## 10. Build workflow for Claude Code

1. Pick ONE screen. Open its `public/designs/<Screen>.dc.html` and read the inline styles.
2. Build the React component reusing the exact tokens above (put them in a `tokens.js`/CSS vars file first).
3. Run dev, open the embedded original (via the shell route) and your component side by side.
4. Diff visually; correct spacing/color/size to match. Do not redesign or add sections.
5. Wire data to Django `/api/*` (see vite proxy). Keep layout identical when swapping mock → live data.
6. Only mark done when it visually matches the source.
