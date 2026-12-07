export interface CreateCategoryInfo {
  name: string;
  description: string;
}

export interface UpdateCategoryInfo {
  id: number;
  name?: string;
  description?: string;
}

export interface Category {
  id: number;
  name?: string;
  description?: string;
}
