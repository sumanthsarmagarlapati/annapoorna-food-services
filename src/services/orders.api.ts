import { http } from './http'
import { endpoints } from './endpoints'
import type { Order, Paginated } from '@/types'

export const ordersApi = {
  getOrders: () =>
    http.get<Paginated<Order>>(endpoints.orders).then((r) => r.data),

  getOrder: (id: string) =>
    http.get<Order>(endpoints.order(id)).then((r) => r.data),

  advanceOrder: (id: string) =>
    http.post(endpoints.orderAdvance(id)).then((r) => r.data),

  resolveIssue: (id: string, resolution: 'resolved' | 'refund' | 'replace') =>
    http.patch(endpoints.orderIssue(id), { resolution }).then((r) => r.data),
}
