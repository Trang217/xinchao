import { createCategoriesQueryOptions } from "@/queries/category-query-options";
import { addCategory, deleteCategory, updateCategories } from "@/services/category";
import { CreateCategoryInfo, UpdateCategoryInfo } from "@/types/category";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCategory(){
    const { data, isSuccess: isGetCatsSuccess} = useQuery(createCategoriesQueryOptions());
    const catData = data?.data ?? [];

    return {
        catData, 
        isGetCatsSuccess, 
      }
}

export function useCreateCat(){
    const queryClient = useQueryClient();
    const { mutate:createCatItem, reset:resetCreateCat, isSuccess:isCreateCatSuccess } = useMutation({
        mutationFn:(catData:CreateCategoryInfo) => addCategory(catData),
        onSuccess: () => 
            queryClient.invalidateQueries({
                queryKey: createCategoriesQueryOptions().queryKey
            })
    });
        
    return { createCatItem, resetCreateCat, isCreateCatSuccess } 
}

export function useUpdateCat(){
    const queryClient = useQueryClient();
    const { mutate:updateCatItem, isSuccess:isUpdateCatSuccess } = useMutation({
        mutationFn:(catData:UpdateCategoryInfo) => updateCategories(catData),
        onSuccess: () => 
            queryClient.invalidateQueries({
                queryKey: createCategoriesQueryOptions().queryKey
            })
    });
        
    return { updateCatItem, isUpdateCatSuccess } 
}

export function useDeleteCat(){
    const queryClient = useQueryClient();
    const { mutate:deleteCat, isSuccess:isDeleteCatSuccess } = useMutation({
        mutationFn:(catId:number) => deleteCategory(catId),
        onSuccess: () => 
            queryClient.invalidateQueries({
                queryKey: createCategoriesQueryOptions().queryKey
            })
    });
        
    return { deleteCat, isDeleteCatSuccess } 
}