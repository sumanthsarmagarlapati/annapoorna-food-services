import type { VegType } from './product'

export type OrderStatus = 'Pending' | 'Packing' | 'Shipped' | 'Delivered'

export interface OrderLine {
  n: string
  q: number
  p: number
}

export interface TimelineStep {
  label: string
  time: string
  done: 0 | 1
}

export interface OrderIssue {
  type: string
  note: string
  open: boolean
  raised: string
}

export interface Order {
  id: string
  name: string
  city: string
  phone: string
  addr: string
  items: number
  date: string
  total: number
  status: OrderStatus
  type: VegType
  vendor?: string
  vendorPhone?: string
  vendorEmail?: string
  courier: string
  awb: string
  eta: string
  lines: OrderLine[]
  timeline: TimelineStep[]
  issue: OrderIssue | null
}
