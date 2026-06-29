export type VegType = 'veg' | 'nonveg'
export type ProductBadge = 'Bestseller' | 'New' | ''

export interface Product {
  id: number
  name: string
  slug: string
  sub: string
  category: string
  vegType: VegType
  prices: [number, number, number]  /* [250g, 500g, 1kg] */
  mrp?: number
  stock: number
  badge: ProductBadge
  labels: string[]
  supplier: string
  vendorId?: number
  rating: number
  reviewsCount: number
  images: string[]
  status: boolean
}

export interface Category {
  id: number
  name: string
  slug: string
  icon: string
  count: string
  vegType: VegType
  bg: string
  fg: string
}

export const WEIGHTS = ['250g', '500g', '1kg'] as const
export type Weight = typeof WEIGHTS[number]
