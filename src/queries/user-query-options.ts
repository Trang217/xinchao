import { getUserDetail } from '@/services/user'
import { queryOptions } from '@tanstack/react-query'

export function createUserQueryOptions() {
  return queryOptions({
    queryKey: ['user'],
    queryFn: () => getUserDetail(),
    staleTime: 24 * 60 * 60 * 1000,
    retry: false
  })
}

