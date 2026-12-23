import { createMyOrderQueryOptions } from "@/queries/order-query-options";
import { getOrderById, placeOrder } from "@/services/order";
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

export function useOrderById(orderId:number){
    const { data , isSuccess, isPending} = useQuery({
        queryKey:["order", orderId],
        queryFn: () => getOrderById(orderId),
        gcTime: 5 * 60 * 1000
    });

    const orderData = data.data ?? null;

    return { orderData, isSuccess, isPending };
}


