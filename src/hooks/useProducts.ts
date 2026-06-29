import { useQuery } from '@tanstack/react-query'
import { catalogApi } from '@/services'
import type { VegType } from '@/types'

export function useProducts(vegType?: VegType) {
  return useQuery({
    queryKey: ['products', vegType ?? 'veg'],
    queryFn: () => catalogApi.getProducts(vegType),
  })
}

export function useProduct(id: number | string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => catalogApi.getProduct(id),
    enabled: id != null,
  })
}

export function useCategories(vegType?: VegType) {
  return useQuery({
    queryKey: ['categories', vegType ?? 'veg'],
    queryFn: () => catalogApi.getCategories(vegType),
  })
}
