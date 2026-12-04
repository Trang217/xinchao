import { CreateCategoryInfo, UpdateCategoryInfo } from "@/types/category";
import axios from "axios";

const BASE_URL = typeof window === "undefined"
        ? `${process.env.BACKEND_URL}/api/categories`
        : "/api/backend/categories";

export async function getAllCategories() {
    const res = await axios.get(`${BASE_URL}/all`);
    return res.data;
}

export async function getCategoryById(id:number) {
    const res = await axios.get(`${BASE_URL}/${id}`);
    return res.data;
}

export async function updateCategories(categoryData: UpdateCategoryInfo) {
  const res = await axios.put(`${BASE_URL}/update`, categoryData);
  return res.data;
  }

export async function addCategory(categoryData: CreateCategoryInfo) {
  const res = await axios.post(`${BASE_URL}`, categoryData);
  return res.data;
  }

export async function deleteCategory(id: number) {
    const res = await axios.delete(`${BASE_URL}/${id}`);
    return res.data;
  }

