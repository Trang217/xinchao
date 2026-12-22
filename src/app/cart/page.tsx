"use client"
import Link from "next/link";
import { CartItem } from "@/components/cart/CartItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import "./cart.css";
import { useCart } from "@/hook/useCart";
import { CartItemType } from "@/types/cart";

export default function CartPage() {
  const { cartData } = useCart();
  const cartItems:CartItemType[] = cartData?.cartItems;
  console.log("cartData", cartData)
  return (
    <main className="cartPage">
      <div className="cartPageInner">
        <nav className="cartBreadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Cart</span>
        </nav>

        <header className="cartPageHeading">
          <p className="cartEyebrow">
            <span className="cartEyebrowLine" aria-hidden="true" />
            A seat at your table
          </p>
          <h1>Your Cart</h1>
          <p className="cartPageSubtitle">
            Your favorite dishes, ready to enjoy.
          </p>
        </header>

        <div className="cartLayout">
          <section
            className="cartItemsSection"
            aria-labelledby="cart-items-title"
          >
            <div className="cartSectionHeading">
              <h2 id="cart-items-title">Your selections</h2>
              <span>3 lovely choices</span>
            </div>
            <div className="cartItemsList">
              {cartItems?.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <Link className="cartContinueLink" href="/menu">
              <span aria-hidden="true">←</span>
              Continue browsing the menu
            </Link>
          </section>

          <OrderSummary
            totalAmount={cartData?.totalAmount}
          />
        </div>
      </div>
    </main>
  );
}
