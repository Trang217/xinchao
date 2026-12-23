import { MenuItem } from "./menu";
export interface CartItemType {
  id: number;
  quantity: number;
  pricePerUnit: number;
  subTotal: number;
  menu: MenuItem;
}

export interface CartData {
  id: number;
  cartItems?: CartItemType[];
  quantity?: number;
  totalAmount?: number;
  deliveryFee:number
}

export interface AddItemToCartInfo {
  menuId:number,
  quantity:number
}
