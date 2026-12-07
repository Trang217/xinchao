import { CreateMenuInfo, UpdateMenuInfo } from "@/types/menu";
import axios from "axios";

const BASE_URL = typeof window === "undefined"
        ? `${process.env.BACKEND_URL}/api/menu`
        : "/api/backend/menu";

export async function getAllMenusBySearch(search?: string) {
  const res = await axios.get(`${BASE_URL}/all`, {
    params: { search}});
  return res.data;
}

export async function getAllMenusByCatId(catId?: number) {
  const res = await axios.get(`${BASE_URL}/all`, {
    params: { catId }});
  return res.data;
}

export async function getAllMenus() {
  const res = await axios.get(`${BASE_URL}/all`)
  return res.data;
}

export async function getMenuById(menuId: number) {
    const res = await axios.get(`${BASE_URL}/${menuId}`);
    return res.data;
}

export async function createMenu(menuData: CreateMenuInfo) {
  const formData = new FormData();
    formData.append("name", menuData.name);
    formData.append("description", menuData.description);
    formData.append("price", String(menuData.price));
    formData.append("categoryId",String(menuData.categoryId) );
    formData.append("imageFile", menuData.imageFile);
  
  const res = await axios.post(`${BASE_URL}`, formData);
  return res.data;
}

export async function updateMenu(menuData: UpdateMenuInfo) {
  const formData = new FormData();

  formData.append("id", String(menuData.id));
  formData.append("categoryId",String(menuData.categoryId));

  if(menuData.name){
    formData.append("name", menuData.name);
  }

  if(menuData.description){
    formData.append("description", menuData.description);
  }

  if(menuData.price !== undefined){
    formData.append("price", String(menuData.price));
  }

  if(menuData.imageFile){
    formData.append("imageFile", menuData.imageFile);
  }
  
  const res = await axios.put(`${BASE_URL}`, formData);
  return res.data;
}

export async function removeItem(menuId: number) {
  const res = await axios.delete(`${BASE_URL}/${menuId}`);
  return res.data;
}
