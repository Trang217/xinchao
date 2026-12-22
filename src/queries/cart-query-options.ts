import { getShoppingCart } from '@/services/cart'
import { queryOptions } from '@tanstack/react-query'

export function createCartQueryOptions() {
  return queryOptions({
    queryKey: ['cart'],
    queryFn: () => getShoppingCart(),
    staleTime: 24 * 60 * 60 * 1000,
  })
}
