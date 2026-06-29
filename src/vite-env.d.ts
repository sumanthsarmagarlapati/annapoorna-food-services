/// <reference types="vite/client" />

declare module '*.css' {
  const content: Record<string, string>
  export default content
}

declare module '@/seed/store.seed.js' {
  import type { VegType } from '@/types'

  export const products: Array<{
    name: string; sub: string; cat: string; prices: [number,number,number]
    rating: number; reviews: number; badge: string; vegType: VegType
  }>
  export const productsNonVeg: typeof products
  export const categories: Array<{ name: string; count: string; icon: string; bg: string; fg: string }>
  export const categoriesNonVeg: typeof categories
  export const combos: Array<{ name: string; sub: string; price: number; mrp: number; save: number; tag: string; dark?: boolean }>
  export const kitchens: Array<{ name: string; city: string; spec: string; rating: number; years: string; type: VegType; promoted: boolean; tint: string; quality: string[] }>
  export const testimonials: Array<{ q: string; name: string; loc: string; rating: number }>
  export const liveOrdersVeg: Array<{ name: string; city: string; item: string }>
  export const liveOrdersNonVeg: typeof liveOrdersVeg
  export const stats: { families: number; ordersDelivered: number; countries: number; rating: number }
  export const seedCartVeg: Array<{ key: string; name: string; weight: string; price: number; qty: number }>
  export const seedCartNonVeg: typeof seedCartVeg
  export const WEIGHTS: ['250g', '500g', '1kg']
  export const FREE_SHIPPING_THRESHOLD: number
  export const FLAT_SHIPPING: number
  export const SANKRANTI: string
}

declare module '@/seed/admin.seed.js' {
  import type { VegType } from '@/types'

  export const adminProducts: Array<{ id: number; name: string; cat: string; sub: string; prices: [number,number,number]; stock: number; badge: string; status: boolean; supplier: string; vegType: VegType }>
  export const supplierOptions: string[]
  export const tasteLabels: string[]
  export const vendors: Array<{
    id: number; name: string; cat: string; email: string; notify: boolean; pay: string
    bank: string; commission: number; sales: string; payout: string; status: boolean; type: VegType
    items: Array<{ id: number; name: string; cat: string; prices: [number,number,number]; stock: number; status: boolean }>
  }>
  export const orders: Array<{
    id: string; name: string; city: string; phone: string; addr: string; items: number
    date: string; total: number; status: string; type: VegType; vendor?: string
    vendorPhone?: string; vendorEmail?: string; courier: string; awb: string; eta: string
    lines: Array<{ n: string; q: number; p: number }>
    timeline: Array<[string, string, 0|1]>
    issue: { type: string; note: string; open: boolean; raised: string } | null
  }>
  export const ORDER_STATUSES: string[]
  export const dashboardKpis: Array<{ label: string; value: string; icon: string; trend: string; up: boolean }>
  export const revenueChart: Array<[string, number]>
  export const dashboardRecentOrders: Array<{ id: string; name: string; total: number; status: string }>
  export const dashboardTopProducts: Array<{ name: string; sold: number; rev: string }>
  export const customers: Array<{ name: string; email: string; city: string; orders: number; spent: string; vip: boolean }>
  export const banners: Array<{ id: number; title: string; tag: string; cta: string; status: boolean }>
  export const festivals: Array<{ id: number; name: string; date: string; color: string; enabled: boolean }>
  export const addons: Array<{ id: number; name: string; price: number; enabled: boolean; icon: string }>
  export const vendorMessages: Array<{ icon: string; text: string; time: string; kind: string }>
  export const promotionRequests: Array<{ title: string; status: string; when: string }>
  export const supportTickets: Array<{ title: string; status: string; when: string }>
  export const promotionTypes: string[]
  export const promotionDurations: string[]
  export const supportRequestTypes: string[]
  export const supportPriorities: string[]
  export const storeSettings: {
    storeName: string; supportEmail: string; phone: string
    freeShippingThreshold: number; flatShipping: number
    internationalShipping: boolean; cod: boolean; gstRate: number; fssai: string
  }
  export const roles: Array<{ id: string; name: string; access: string }>
}
