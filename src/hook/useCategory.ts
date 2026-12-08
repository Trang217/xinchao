import { createCategoriesQueryOptions } from "@/queries/category-query-options";
import { addCategory, deleteCategory, updateCategories } from "@/services/category";
import { CreateCategoryInfo, UpdateCategoryInfo } from "@/types/category";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCategory(){
    const queryClient = useQueryClient();
    const { data, isSuccess: isGetCatsSuccess} = useQuery(createCategoriesQueryOptions());
    const catData = data?.data ?? [];

    const invalidateCats = () => 
        queryClient.invalidateQueries({
            queryKey: createCategoriesQueryOptions().queryKey
        });
    

    const { mutate: deleteCat ,isSuccess: isDeleteCatSuccess} = useMutation({
        mutationFn:(catId:number) => deleteCategory(catId),
        onSuccess:invalidateCats
    })

    const { mutate: createCatItem, reset: resetCreateCat , isSuccess: isCreateCatSuccess } = useMutation({
        mutationFn:(catInfo:CreateCategoryInfo) => addCategory(catInfo),
        onSuccess:invalidateCats
    })

    const { mutate: updateCatItem, isSuccess: isUpdateCatSuccess } = useMutation({
        mutationFn:(catInfo:UpdateCategoryInfo) => updateCategories(catInfo),
        onSuccess:invalidateCats
    })

    return {
        catData, 
        createCatItem, 
        deleteCat, 
        updateCatItem, 
        resetCreateCat,
        isGetCatsSuccess, 
        isDeleteCatSuccess, 
        isCreateCatSuccess, 
        isUpdateCatSuccess }
}