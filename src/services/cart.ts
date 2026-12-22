import { AddItemToCartInfo } from "@/types/cart";
import axios from "axios";

const BASE_URL = typeof window === "undefined"
        ? `${process.env.BACKEND_URL}/api/cart`
        : "/api/backend/cart";

export async function getShoppingCart() {
  const res = await axios.get(`${BASE_URL}`);
  return res.data;
}

export async function addItemToCart(cartData: AddItemToCartInfo) {
  const res = await axios.post(`${BASE_URL}/items`, cartData);
  return res.data;
}

export async function incrementItem(menuId: number) {
  const res = await axios.put(
    `${BASE_URL}/items/increment/${menuId}`, null);
  return res.data;
}

export async function decrementItem(menuId: number) {
  const res = await axios.put(
    `${BASE_URL}/items/decrement/${menuId}`, null);
  return res.data;
}

export async function removeItem(cartItemId: number) {
  const res = await axios.delete(
    `${BASE_URL}/items/${cartItemId}`);
  return res.data;
}

export async function clearShoppingCart() {
  const res = await axios.delete(`${BASE_URL}`);
  return res.data;
}
