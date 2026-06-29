import { http } from './http'
import { endpoints } from './endpoints'
import type { Cart, CartLine } from '@/types'

export const cartApi = {
  getCart: () =>
    http.get<Cart>(endpoints.cart).then((r) => r.data),

  addLine: (line: Omit<CartLine, 'key'>) =>
    http.post<Cart>(endpoints.cart, line).then((r) => r.data),

  updateLine: (key: string, qty: number) =>
    http.patch<Cart>(`${endpoints.cart}${key}/`, { qty }).then((r) => r.data),

  removeLine: (key: string) =>
    http.delete(`${endpoints.cart}${key}/`).then((r) => r.data),

  checkout: (payload: unknown) =>
    http.post(endpoints.checkout, payload).then((r) => r.data),
}
