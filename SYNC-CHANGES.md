# Syncing latest design changes into your generated project

Use this when you've ALREADY generated the React project and need to pull in newer
design tweaks made here. There are two kinds of change — handle each differently.

## A. The logo (just a file swap — no rebuild)

The brand seal text was updated to **"HYGIENE AND TASTY"** (was "Veg Caterings & Prasadalu").
It's the same filename, so simply **overwrite the image** wherever it lives in your project:

- Replace `public/designs/assets/logo-seal.jpeg` (if you kept the embedded designs), AND
- Replace any copy you moved into your app, e.g. `src/assets/logo-seal.jpeg` / `public/logo-seal.jpeg`.

Download the latest from the frontend bundle and copy the file over. Hard-refresh the browser
(the old logo may be cached).

## B. Design/markup changes (re-apply to your React components)

If Claude Code already built native React components, replacing the `.dc.html` files alone won't
update them — you must re-apply the deltas. Re-download the frontend bundle (the `public/designs/*`
are current) and give Claude Code this prompt:

```
The reference designs in public/designs/ were updated. Re-sync these specific changes into the
existing React components, matching the updated designs exactly (port, don't redesign):

1. Logo: brand seal text is now "HYGIENE AND TASTY" — ensure the new public/designs/assets/logo-seal.jpeg
   is used everywhere (header, footer, admin sidebar, intro, mobile). It's a file swap.
2. Store header: nav is Pickles · Sweets · Gift Boxes · Kitchens (Karam & Podulu removed);
   Veg|Non-Veg toggle + Kitchens link in the header. Confirm components match Annapoorna Store.dc.html.
3. Kitchens: storefront "Kitchens" directory + homepage "Quality Partner Kitchens" slider appear in
   BOTH veg and non-veg modes (filtered by mode). Data in src/seed/store.seed.js (kitchens).
4. Intro entry gate: pick Veg/Non-Veg kitchen, auto-redirect to Veg after 10s, replay from footer.
5. Mobile: implement the responsive breakpoints for Home, Category, Product, Cart, Checkout, plus
   Intro gate, Non-Veg mode, and Kitchens (see Mobile Screens.dc.html). Same components, responsive CSS.
6. Admin/vendor portal items (if not already built): order tracking, vendor console, role-based
   provider view, support & promotion request modals — per Annapoorna Admin.dc.html and src/seed/admin.seed.js.

For each, open the matching public/designs/*.dc.html, diff against the current component, and apply
only the differences. Use exact tokens/seed data. Do not restyle unrelated parts.
```

## Tip for next time
Keep `public/designs/*` in your repo as the visual source of truth. When designs change, replace
those files and run a "re-sync the diffs" task — small, reviewable updates instead of regenerating.
