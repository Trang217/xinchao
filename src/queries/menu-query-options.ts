import { getAllMenus } from '@/services/menu'
import { queryOptions } from '@tanstack/react-query'

export function createMenuQueryOptions() {
  return queryOptions({
    queryKey: ['menu'],
    queryFn: () => getAllMenus(),
    staleTime: 5 * 60 * 1000,
  })
}

