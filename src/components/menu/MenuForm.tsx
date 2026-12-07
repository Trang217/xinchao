import { createCategoriesQueryOptions } from "@/queries/category-query-options";
import { createMenu } from "@/services/menu";
import { Category } from "@/types/category";
import { CreateMenuInfo } from "@/types/menu";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ImagePlus } from "lucide-react";
import { SubmitEvent } from "react";

export interface MenuFormCategory {
  id: string | number;
  name: string;
}

export interface MenuFormValues {
  name: string;
  description: string;
  price: number;
  categoryId: number;
  imageFile: File | null;
}

interface MenuFormProps {
  initialValues?: Partial<MenuFormValues>;
  primaryActionLabel?: string;
  onCancel: () => void;
}

export function MenuForm({
  initialValues,
  primaryActionLabel = "Create Dish",
  onCancel,
}: MenuFormProps) {

  const { data } = useQuery(createCategoriesQueryOptions());
  const { mutate,reset, isSuccess, data:menuResponse } = useMutation({
    mutationFn: createMenu,
  })
  const categories: Category[] = data?.data ?? [];
  console.log("cate", categories)

  function handleSubmit (formEvent: SubmitEvent<HTMLFormElement>):void{
  formEvent.preventDefault();
    const formData = new FormData(formEvent.currentTarget);
    const form = formEvent.currentTarget;
    console.log(Object.fromEntries(formData));

    const imageFile = formData.get("imageFile");

    if(!(imageFile instanceof File) || imageFile.size === 0){
      return;
    }
    const menuData:CreateMenuInfo = {
      name: String(formData.get("name")),
      description: String(formData.get("description")),
      price: Number(formData.get("price")),
      categoryId:Number(formData.get("categoryId")),
      imageFile: imageFile

    }
    mutate(menuData, {
      onSuccess: ()=>{ form.reset() }
    });
  }
  return (
    <form onSubmit={handleSubmit} onChange={() => reset()} className="menuForm">
      <div className="menuFormFields">
        <div className="menuFormField">
          <label htmlFor="dish-name">Dish Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Phở Bò"
          />
        </div>

        <div className="menuFormField">
          <label htmlFor="dish-description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe the dish, its ingredients, and what makes it special."
            rows={3}
          />
        </div>

        <div className="menuFormRow">
          <div className="menuFormField">
            <label htmlFor="dish-price">Price (€)</label>
            <div className="menuPriceInput">
              <span aria-hidden="true">€</span>
              <input
                id="price"
                name="price"
                type="number"
                inputMode="decimal"
                step="0.01"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="menuFormField">
            <label htmlFor="dish-category">Category</label>
            <select
              id="dish-category"
              name="categoryId"
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="menuFormField">
          <span className="menuFormLabel">Dish Image</span>
          <label className="menuImageUpload">
            <input
              className="menuImageInput"
              id="imageFile"
              name="imageFile"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              aria-label="Choose a dish image"
            />
            <span className="menuImageUploadIcon" aria-hidden="true">
              <ImagePlus size={19} strokeWidth={1.7} />
            </span>
            <span className="menuImageUploadText">
              <span>
                <strong>Click to upload</strong> or drag and drop
              </span>
              <small>JPG, PNG, or WebP</small>
            </span>
          </label>
        </div>
      </div>
      {isSuccess && (
        <p className="text-green-500">{menuResponse.message}</p>
      )}

      <div className="menuFormFooter">
        <button
          type="submit"
          className="menuFormButton menuFormButtonSecondary"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="menuFormButton menuFormButtonPrimary"
        >
          {primaryActionLabel}
        </button>
      </div>
    </form>
  );
}
