export const endpoints = {
  products:   '/products/',
  product:    (id: number | string) => `/products/${id}/`,
  categories: '/categories/',

  productsNonVeg:   '/products/?veg_type=nonveg',
  categoriesNonVeg: '/categories/?veg_type=nonveg',

  orders:   '/orders/',
  order:    (id: string) => `/orders/${id}/`,
  orderAdvance: (id: string) => `/orders/${id}/advance/`,
  orderIssue:   (id: string) => `/orders/${id}/issue/`,

  vendors:       '/vendors/',
  vendor:        (id: number | string) => `/vendors/${id}/`,
  vendorItems:   (id: number | string) => `/vendors/${id}/items/`,

  cart:     '/cart/',
  checkout: '/checkout/',

  auth: {
    login:  '/auth/login/',
    me:     '/auth/me/',
    logout: '/auth/logout/',
  },

  dashboard: {
    metrics:      '/dashboard/metrics/',
    revenueChart: '/dashboard/revenue-chart/',
    recentOrders: '/dashboard/recent-orders/',
    topProducts:  '/dashboard/top-products/',
  },

  banners:    '/banners/',
  festivals:  '/festivals/',
  addons:     '/addons/',
  discounts:  '/discounts/',
  reviews:    '/reviews/',
  customers:  '/customers/',
  settings:   '/settings/',

  vendorPortal: {
    messages:           '/vendor-portal/messages/',
    promotionRequests:  '/vendor-portal/promotion-requests/',
    supportTickets:     '/vendor-portal/support-tickets/',
  },
} as const
