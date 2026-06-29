import { http } from './http'
import { endpoints } from './endpoints'
import type { Vendor, VendorItem, Paginated } from '@/types'

export const vendorsApi = {
  getVendors: () =>
    http.get<Paginated<Vendor>>(endpoints.vendors).then((r) => r.data),

  getVendor: (id: number | string) =>
    http.get<Vendor>(endpoints.vendor(id)).then((r) => r.data),

  getVendorItems: (id: number | string) =>
    http.get<VendorItem[]>(endpoints.vendorItems(id)).then((r) => r.data),

  updateVendor: (id: number | string, data: Partial<Vendor>) =>
    http.patch<Vendor>(endpoints.vendor(id), data).then((r) => r.data),
}
