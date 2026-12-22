import { createMyOrderQueryOptions } from "@/queries/order-query-options";
import { placeOrder } from "@/services/order";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useOrder(){
    const { data, isSuccess: isGetOrdersSuccess} = useQuery(createMyOrderQueryOptions());
    const ordersData = data?.data ?? [];
console.log(" ordersData ", data)
    return { ordersData, isGetOrdersSuccess }
}

export function usePlaceOrder(){
    const queryClient = useQueryClient();
    const { mutate: placeUserOrder , isSuccess: isPlaceOrderSuccess} = useMutation({
        mutationFn: placeOrder,
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createMyOrderQueryOptions().queryKey
        })
    });

    return { placeUserOrder, isPlaceOrderSuccess};
}


