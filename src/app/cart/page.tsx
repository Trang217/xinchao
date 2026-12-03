import { Suspense } from "react";
import Link from "next/link";
import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { CartItem } from "@/components/cart/CartItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import type { CartItemDisplay } from "@/components/cart/cart-types";
import "./cart.css";

const cartItems: CartItemDisplay[] = [
  {
    id: 1,
    name: "Phở Bò",
    description: "Slow-simmered beef broth, rice noodles and fragrant herbs.",
    unitPrice: "105.000 ₫",
    quantity: 2,
    subtotal: "210.000 ₫",
  },
  {
    id: 2,
    name: "Bún Bò Huế",
    description: "A bold, lemongrass-scented broth with a gentle warmth.",
    unitPrice: "112.000 ₫",
    quantity: 1,
    subtotal: "112.000 ₫",
  },
  {
    id: 3,
    name: "Gỏi Cuốn",
    description: "Fresh rice paper rolls with garden herbs and peanut sauce.",
    unitPrice: "68.000 ₫",
    quantity: 2,
    subtotal: "136.000 ₫",
  },
];

export default function CartPage() {
  return (
    <>
      <Suspense
        fallback={<div className="h-22 bg-background" aria-hidden="true" />}
      >
        <Header />
      </Suspense>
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
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              <Link className="cartContinueLink" href="/menu">
                <span aria-hidden="true">←</span>
                Continue browsing the menu
              </Link>
            </section>

            <OrderSummary
              subtotal="458.000 ₫"
              deliveryFee="25.000 ₫"
              total="483.000 ₫"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
