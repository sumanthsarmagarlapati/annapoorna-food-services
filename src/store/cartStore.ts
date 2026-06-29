import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine, Weight } from '@/types'

export const FREE_SHIPPING_THRESHOLD = 999
export const FLAT_SHIPPING = 60

interface CartState {
  lines: CartLine[]
  addItem: (name: string, weight: Weight, price: number) => void
  removeItem: (key: string) => void
  updateQty: (key: string, qty: number) => void
  clearCart: () => void
  total: () => number
  shipping: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],

      addItem: (name, weight, price) => {
        const key = `${name}-${weight}`
        set((s) => {
          const existing = s.lines.find((l) => l.key === key)
          if (existing) {
            return { lines: s.lines.map((l) => l.key === key ? { ...l, qty: l.qty + 1 } : l) }
          }
          return { lines: [...s.lines, { key, name, weight, price, qty: 1 }] }
        })
      },

      removeItem: (key) =>
        set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),

      updateQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0
            ? s.lines.filter((l) => l.key !== key)
            : s.lines.map((l) => l.key === key ? { ...l, qty } : l),
        })),

      clearCart: () => set({ lines: [] }),

      total: () => get().lines.reduce((sum, l) => sum + l.price * l.qty, 0),

      shipping: () => {
        const t = get().total()
        return t === 0 ? 0 : t >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING
      },
    }),
    { name: 'annapoorna-cart' },
  ),
)
