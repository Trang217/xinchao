import type { ReviewDTO } from "./review";

export interface MenuItem {
  id?: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  categoryId: number;
  imageFile?: File;
  reviews?: ReviewDTO[];
}

export interface CreateMenuInfo {
  name: string,
  description: string,
  price: number,
  categoryId: number,
  imageFile: File
}


export interface UpdateMenuInfo {
  id: number,
  name?: string,
  description?: string,
  price?: number,
  categoryId: number,
  imageFile?: File
}
