import { createCartQueryOptions } from "@/queries/cart-query-options";
import {  incrementItem, decrementItem, removeItem, clearShoppingCart, addItemToCart } from "@/services/cart";
import { AddItemToCartInfo } from "@/types/cart";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCart(){
    const { data, isSuccess: isGetCartSuccess} = useQuery(createCartQueryOptions());
    const cartData = data?.data ?? null;
console.log(" cartData ", data)
    return { cartData, isGetCartSuccess }
}

export function useAddItemToCart(){
    const queryClient = useQueryClient();
    const { mutate: addItem , isSuccess: isAddItemSuccess} = useMutation({
        mutationFn:(cartData:AddItemToCartInfo) => addItemToCart(cartData),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createCartQueryOptions().queryKey
        })
    });

    return { addItem, isAddItemSuccess};
}

export function useRemoveItem(){
    const queryClient = useQueryClient();
    const { mutate: deleteItem ,isSuccess: isRemoveCartItemSuccess} = useMutation({
        mutationFn:(cartItemId:number) => removeItem(cartItemId),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createCartQueryOptions().queryKey
        })
    });

    return { deleteItem, isRemoveCartItemSuccess};
}

export function useClearCart(){
    const queryClient = useQueryClient();
    const { mutate: clearCart ,isSuccess: isRemoveCartItemSuccess} = useMutation({
        mutationFn: clearShoppingCart,
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createCartQueryOptions().queryKey
        })
    });

    return { clearCart, isRemoveCartItemSuccess};
}

export function useIncreaseItem(){
    const queryClient = useQueryClient();
    const { mutate: increaseItem , isSuccess: isIncreaseSuccess} = useMutation({
        mutationFn:(menuId:number) => incrementItem(menuId),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createCartQueryOptions().queryKey
        })
    });

    return { increaseItem, isIncreaseSuccess};
}

export function useDecreaseItem(){
    const queryClient = useQueryClient();
    const { mutate: decreaseItem , isSuccess: isDecreaseSuccess} = useMutation({
        mutationFn:(menuId:number) => decrementItem(menuId),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createCartQueryOptions().queryKey
        })
    });

    return { decreaseItem, isDecreaseSuccess};
}

