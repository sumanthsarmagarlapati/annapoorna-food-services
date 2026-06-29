import { http, HttpResponse } from 'msw'

// ----- Seed data (verbatim from src/seed/*.seed.js) -----
import {
  products,
  productsNonVeg,
  categories,
  categoriesNonVeg,
  combos,
  kitchens,
  testimonials,
  liveOrdersVeg,
  liveOrdersNonVeg,
  stats,
  seedCartVeg,
} from '@/seed/store.seed.js'

import {
  adminProducts,
  supplierOptions,
  tasteLabels,
  vendors,
  orders,
  dashboardKpis,
  revenueChart,
  dashboardRecentOrders,
  dashboardTopProducts,
  customers,
  banners,
  festivals,
  addons,
  vendorMessages,
  promotionRequests,
  supportTickets,
  promotionTypes,
  promotionDurations,
  supportRequestTypes,
  supportPriorities,
  storeSettings,
} from '@/seed/admin.seed.js'

const BASE = '/api'

const paginated = <T>(results: T[]) => ({
  count: results.length,
  next: null,
  previous: null,
  results,
})

const enrichProduct = (p: Record<string, unknown>, idx: number) => ({
  id: idx + 1,
  slug: String(p.name).toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
  labels: [],
  supplier: 'In-house kitchen',
  images: [],
  reviewsCount: p.reviews,
  status: true,
  stock: 20,
  mrp: undefined,
  vendorId: undefined,
  ...p,
})

const enrichCategory = (c: Record<string, unknown>, idx: number) => ({
  id: idx + 1,
  slug: String(c.name).toLowerCase().replace(/\s+/g, '-'),
  ...c,
})

export const handlers = [
  // ---- Products ----
  http.get(`${BASE}/products/`, ({ request }) => {
    const url = new URL(request.url)
    const vegType = url.searchParams.get('veg_type')
    const list = vegType === 'nonveg' ? productsNonVeg : products
    return HttpResponse.json(paginated(list.map(enrichProduct)))
  }),

  http.get(`${BASE}/products/:id/`, ({ params }) => {
    const all = [...products, ...productsNonVeg]
    const idx = Number(params.id) - 1
    const product = all[idx] ?? all[0]
    return HttpResponse.json(enrichProduct(product, idx))
  }),

  // ---- Categories ----
  http.get(`${BASE}/categories/`, ({ request }) => {
    const url = new URL(request.url)
    const vegType = url.searchParams.get('veg_type')
    const list = vegType === 'nonveg' ? categoriesNonVeg : categories
    return HttpResponse.json(list.map(enrichCategory))
  }),

  // ---- Orders ----
  http.get(`${BASE}/orders/`, () => HttpResponse.json(paginated(orders))),

  http.get(`${BASE}/orders/:id/`, ({ params }) => {
    const order = orders.find((o: { id: string }) => o.id === params.id) ?? orders[0]
    return HttpResponse.json(order)
  }),

  http.post(`${BASE}/orders/:id/advance/`, ({ params }) => {
    const order = orders.find((o: { id: string }) => o.id === params.id)
    return HttpResponse.json({ ok: true, orderId: params.id, order })
  }),

  http.patch(`${BASE}/orders/:id/issue/`, async ({ request, params }) => {
    const body = await request.json() as Record<string, unknown>
    return HttpResponse.json({ ok: true, orderId: params.id, resolution: body.resolution })
  }),

  // ---- Vendors ----
  http.get(`${BASE}/vendors/`, () => HttpResponse.json(paginated(vendors))),

  http.get(`${BASE}/vendors/:id/`, ({ params }) => {
    const vendor = vendors.find((v: { id: number }) => v.id === Number(params.id)) ?? vendors[0]
    return HttpResponse.json(vendor)
  }),

  http.get(`${BASE}/vendors/:id/items/`, ({ params }) => {
    const vendor = vendors.find((v: { id: number }) => v.id === Number(params.id)) ?? vendors[0]
    return HttpResponse.json(vendor.items)
  }),

  http.patch(`${BASE}/vendors/:id/`, async ({ request, params }) => {
    const body = await request.json() as Record<string, unknown>
    const vendor = vendors.find((v: { id: number }) => v.id === Number(params.id)) ?? vendors[0]
    return HttpResponse.json({ ...vendor, ...body })
  }),

  // ---- Cart ----
  http.get(`${BASE}/cart/`, () =>
    HttpResponse.json({ lines: seedCartVeg })
  ),

  http.post(`${BASE}/cart/`, async ({ request }) => {
    const body = await request.json() as Record<string, unknown>
    return HttpResponse.json({ lines: [...seedCartVeg, body] })
  }),

  http.patch(`${BASE}/cart/:key/`, async ({ request, params }) => {
    const body = await request.json() as Record<string, unknown>
    return HttpResponse.json({ ok: true, key: params.key, qty: body.qty })
  }),

  http.delete(`${BASE}/cart/:key/`, () =>
    HttpResponse.json({ ok: true })
  ),

  http.post(`${BASE}/checkout/`, () =>
    HttpResponse.json({ orderId: '#AP-XXXX', success: true })
  ),

  // ---- Auth ----
  http.post(`${BASE}/auth/login/`, async ({ request }) => {
    const body = await request.json() as Record<string, unknown>
    return HttpResponse.json({
      token: 'mock-jwt-token',
      user: {
        id: 1,
        name: 'Ravi (Owner)',
        email: body.email,
        role: 'owner',
        vendorId: undefined,
      },
    })
  }),

  http.get(`${BASE}/auth/me/`, () =>
    HttpResponse.json({
      id: 1,
      name: 'Ravi (Owner)',
      email: 'admin@annapoorna.in',
      role: 'owner',
      vendorId: undefined,
    })
  ),

  http.post(`${BASE}/auth/logout/`, () => HttpResponse.json({ ok: true })),

  // ---- Dashboard ----
  http.get(`${BASE}/dashboard/metrics/`, () =>
    HttpResponse.json({ kpis: dashboardKpis, stats })
  ),

  http.get(`${BASE}/dashboard/revenue-chart/`, () =>
    HttpResponse.json({ chart: revenueChart })
  ),

  http.get(`${BASE}/dashboard/recent-orders/`, () =>
    HttpResponse.json(dashboardRecentOrders)
  ),

  http.get(`${BASE}/dashboard/top-products/`, () =>
    HttpResponse.json(dashboardTopProducts)
  ),

  // ---- Marketing ----
  http.get(`${BASE}/banners/`, () => HttpResponse.json(banners)),
  http.get(`${BASE}/festivals/`, () => HttpResponse.json(festivals)),
  http.get(`${BASE}/addons/`, () => HttpResponse.json(addons)),

  // ---- Customers ----
  http.get(`${BASE}/customers/`, () => HttpResponse.json(paginated(customers))),

  // ---- Settings ----
  http.get(`${BASE}/settings/`, () => HttpResponse.json(storeSettings)),

  // ---- Admin Products ----
  http.get(`${BASE}/admin/products/`, () =>
    HttpResponse.json({
      ...paginated(adminProducts),
      supplierOptions,
      tasteLabels,
    })
  ),

  // ---- Store extras (kitchens, combos, testimonials, live orders, stats) ----
  http.get(`${BASE}/kitchens/`, () => HttpResponse.json(kitchens)),
  http.get(`${BASE}/combos/`, () => HttpResponse.json(combos)),
  http.get(`${BASE}/testimonials/`, () => HttpResponse.json(testimonials)),
  http.get(`${BASE}/live-orders/`, ({ request }) => {
    const url = new URL(request.url)
    const mode = url.searchParams.get('mode')
    return HttpResponse.json(mode === 'nonveg' ? liveOrdersNonVeg : liveOrdersVeg)
  }),
  http.get(`${BASE}/stats/`, () => HttpResponse.json(stats)),

  // ---- Vendor Portal ----
  http.get(`${BASE}/vendor-portal/messages/`, () =>
    HttpResponse.json(vendorMessages)
  ),

  http.get(`${BASE}/vendor-portal/promotion-requests/`, () =>
    HttpResponse.json(promotionRequests)
  ),

  http.get(`${BASE}/vendor-portal/support-tickets/`, () =>
    HttpResponse.json(supportTickets)
  ),

  http.post(`${BASE}/vendor-portal/promotion-requests/`, async ({ request }) => {
    const body = await request.json() as Record<string, unknown>
    return HttpResponse.json({ ok: true, ...body })
  }),

  http.post(`${BASE}/vendor-portal/support-tickets/`, async ({ request }) => {
    const body = await request.json() as Record<string, unknown>
    return HttpResponse.json({ ok: true, ...body })
  }),

  http.get(`${BASE}/vendor-portal/field-options/`, () =>
    HttpResponse.json({
      promotionTypes,
      promotionDurations,
      supportRequestTypes,
      supportPriorities,
    })
  ),
]
