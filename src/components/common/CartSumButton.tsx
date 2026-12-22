"use client"
import { useCart } from "@/hook/useCart"
import { MenuItem } from "@/types/menu";
import { ShoppingBag } from "lucide-react"
import Link from "next/link"

interface CartItem {
    id:number,
    menu:MenuItem,
    quantity:number,
    pricePerUnit:number,
    subTotal:number
};

function CartSumButton() {
  const { cartData } = useCart();
  const totalItem = cartData?.cartItems?.reduce((total:number, item:CartItem) => total + item.quantity, 0) ?? 0;
  return (
   <Link className="cart-link" href="/cart" aria-label="View your cart">
        <ShoppingBag size={17} strokeWidth={1.8} aria-hidden="true" />
        <span>Cart</span>
        <span className="cart-count">{totalItem}</span>
    </Link>
  )
}

export default CartSumButton;
