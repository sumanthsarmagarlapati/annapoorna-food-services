import type { Weight } from './product'

export interface CartLine {
  key: string
  name: string
  weight: Weight
  price: number
  qty: number
}

export interface Cart {
  lines: CartLine[]
}
