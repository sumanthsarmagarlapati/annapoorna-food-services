import type { VegType } from './product'

export interface VendorItem {
  id: number
  name: string
  cat: string
  prices: [number, number, number]
  stock: number
  status: boolean
}

export interface Vendor {
  id: number
  name: string
  cat: string
  email: string
  notify: boolean
  pay: string
  bank: string
  commission: number
  sales: string
  payout: string
  status: boolean
  type: VegType
  items: VendorItem[]
}

export interface Kitchen {
  name: string
  city: string
  spec: string
  rating: number
  years: string
  type: VegType
  promoted: boolean
  tint: string
  quality: string[]
}
