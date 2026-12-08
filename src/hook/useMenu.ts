import { createMenuQueryOptions } from "@/queries/menu-query-options";
import { createMenu, removeItem, updateMenu } from "@/services/menu";
import { CreateMenuInfo, UpdateMenuInfo } from "@/types/menu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useMenu(){
    const { data, isSuccess: isGetMenuSuccess} = useQuery(createMenuQueryOptions());
    const menuData = data?.data ?? [];
console.log(" menuData = data?.data ?? [];", data)
    return { menuData, isGetMenuSuccess }
}

export function useDeleteMenu(){
    const queryClient = useQueryClient();
    const { mutate: deleteMenu ,isSuccess: isDeleteMenuSuccess} = useMutation({
        mutationFn:(menuId:number) => removeItem(menuId),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createMenuQueryOptions().queryKey
        })
    });

    return { deleteMenu, isDeleteMenuSuccess};
}

export function useCreateMenu(){
    const queryClient = useQueryClient();
    const { mutate: createMenuItem , reset: resetCreateMenu, isSuccess: isCreateMenuSuccess} = useMutation({
        mutationFn:(menuItem:CreateMenuInfo) => createMenu(menuItem),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createMenuQueryOptions().queryKey
        })
    });

    return { createMenuItem, resetCreateMenu, isCreateMenuSuccess};
}

export function useUpdateMenu(){
    const queryClient = useQueryClient();
    const { mutate: updateMenuItem , isSuccess: isUpdateMenuSuccess} = useMutation({
        mutationFn:(menuItem:UpdateMenuInfo) => updateMenu(menuItem),
        onSuccess:() => queryClient.invalidateQueries({
            queryKey: createMenuQueryOptions().queryKey
        })
    });

    return { updateMenuItem, isUpdateMenuSuccess};
}