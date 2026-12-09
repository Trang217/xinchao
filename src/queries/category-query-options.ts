import { getAllCategories } from '@/services/category'
import { queryOptions } from '@tanstack/react-query'

export function createCategoriesQueryOptions() {
  return queryOptions({
    queryKey: ['categories'],
    queryFn: () => getAllCategories(),
    staleTime: 24 * 60 * 60 * 1000,
  })
}

