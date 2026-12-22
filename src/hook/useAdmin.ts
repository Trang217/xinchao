import { createOrderQueryOptions } from "@/queries/order-query-options";
import {  useQuery } from "@tanstack/react-query";

export function useAdmin(){
    const { data, isSuccess: isGetOrdersSuccess} = useQuery(createOrderQueryOptions());
    const ordersData = data?.data ?? [];
console.log(" ordersData ", data)
    return { ordersData, isGetOrdersSuccess }
}


