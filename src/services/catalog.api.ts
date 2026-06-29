import { http } from './http'
import { endpoints } from './endpoints'
import type { Product, Category, Paginated, VegType } from '@/types'

export const catalogApi = {
  getProducts: (vegType?: VegType) => {
    const url = vegType === 'nonveg' ? endpoints.productsNonVeg : endpoints.products
    return http.get<Paginated<Product>>(url).then((r) => r.data)
  },

  getProduct: (id: number | string) =>
    http.get<Product>(endpoints.product(id)).then((r) => r.data),

  getCategories: (vegType?: VegType) => {
    const url = vegType === 'nonveg' ? endpoints.categoriesNonVeg : endpoints.categories
    return http.get<Category[]>(url).then((r) => r.data)
  },
}
