
import { getAllOrders, getOrdersOfUser } from '@/services/order'
import { queryOptions } from '@tanstack/react-query'

export function createOrderQueryOptions( orderStatus?: string, page = 0, size = 100) {
  return queryOptions({
    queryKey: ['orders', "all"],
    queryFn: () => getAllOrders(orderStatus, page, size),
    staleTime: 60 * 60 * 1000,
  })
}

export function createMyOrderQueryOptions() {
  return queryOptions({
    queryKey: ['orders', "me"],
    queryFn: () => getOrdersOfUser(),
    staleTime: 60 * 60 * 1000,
  })
}