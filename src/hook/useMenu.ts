import { createMenuQueryOptions } from "@/queries/menu-query-options";
import { createMenu, removeItem, updateMenu } from "@/services/menu";
import { CreateMenuInfo, UpdateMenuInfo } from "@/types/menu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useMenu(){
    const queryClient = useQueryClient();
    const { data, isSuccess: isGetMenuSuccess} = useQuery(createMenuQueryOptions());
    const menuData = data?.data ?? [];
console.log(" menuData = data?.data ?? [];", data)
    const invalidateMenu = () => 
        queryClient.invalidateQueries({
            queryKey: createMenuQueryOptions().queryKey
        });

    const { mutate: deleteMenu ,isSuccess: isDeleteMenuSuccess} = useMutation({
        mutationFn:(menuId:number) => removeItem(menuId),
        onSuccess:invalidateMenu
    })

    const { mutate: createMenuItem, reset: resetCreateMenu , isSuccess: isCreateMenuSuccess } = useMutation({
        mutationFn:(menuInfo:CreateMenuInfo) => createMenu(menuInfo),
        onSuccess:invalidateMenu
    })

    const { mutate: updateMenuItem, isSuccess: isUpdateMenuSuccess } = useMutation({
        mutationFn:(menuInfo:UpdateMenuInfo) => updateMenu(menuInfo),
        onSuccess:invalidateMenu
    })

    return {
        menuData, 
        createMenuItem, 
        deleteMenu, 
        updateMenuItem, 
        resetCreateMenu,
        isGetMenuSuccess, 
        isDeleteMenuSuccess, 
        isCreateMenuSuccess, 
        isUpdateMenuSuccess }
}