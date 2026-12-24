"use client"
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./checkout.css";
import { useAuth } from "@/hook/useAuth";
import { useCart } from "@/hook/useCart";
import { CartItemType } from "@/types/cart";

import { usePlaceOrder } from "@/hook/useOrder";
import { useRouter } from "next/navigation";


const formatPrice = (amount: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(amount);

export default function CheckoutPage() {
    const router = useRouter();
    const { placeUserOrder, isPlaceOrderPending} = usePlaceOrder();
    const { user } = useAuth();
    const { cartData } = useCart();
    const deliveryFee = cartData?.deliveryFee ?? 0;
    const totalAmount = cartData?.totalAmount ?? 0;
    const subAmount = totalAmount - deliveryFee;
    console.log("checkout", user, cartData)
    function handlePlaceOrder(){
        placeUserOrder(undefined, {
            onSuccess: (response) => {
                router.push(`/payment/${response.data}`)
            }
        })
    }
  return (
    <main className="checkoutPage">
      <div className="checkoutPageInner">
        <nav className="checkoutBreadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/cart">Cart</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Checkout</span>
        </nav>

        <header className="checkoutHeading">
          <h1>Checkout</h1>
          <p>Review your details before placing your order.</p>
        </header>

        <div className="checkoutLayout">
          <div className="checkoutDetails">
            <section className="checkoutSection" aria-labelledby="contact-title">
              <h2 id="contact-title">Contact information</h2>
              <div className="checkoutFields">
                <label className="checkoutField checkoutFieldWide">
                  <span>Full name</span>
                  <input
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    value={user?.name ?? ""}
                    disabled
                  />
                </label>
                <label className="checkoutField">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={user?.email ?? ""}
                    disabled
                  />
                </label>
                <label className="checkoutField">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={user?.phoneNumber ?? ""}
                    disabled
                  />
                </label>

                 <label className="checkoutField">
                  <span>Address</span>
                  <input
                    type="text"
                    name="address"
                    autoComplete="address"
                    value={user?.address ?? ""}
                    disabled
                  />
                </label>
              </div>
            </section>

            <Link className="checkoutBackLink" href="/cart">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Cart
            </Link>
          </div>

          <aside className="checkoutSummary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order summary</h2>

            <ul className="checkoutItems">
              {cartData?.cartItems?.map((item:CartItemType) => (
                <li className="checkoutItem" key={item.id}>
                  <div className="checkoutItemImage">
                    <Image
                      src={item.menu.imageUrl}
                      alt={item.menu.name}
                      fill
                      unoptimized
                      sizes="80px"
                    />
                  </div>
                  <div className="checkoutItemInfo">
                    <h3>{item.menu.name}</h3>
                    <p>
                      Qty {item.quantity} <span aria-hidden="true">·</span>{" "}
                      {formatPrice(item.pricePerUnit)} each
                    </p>
                  </div>
                  <span className="checkoutItemPrice">
                    {formatPrice(item.subTotal)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="checkoutTotals">
              <div className="checkoutTotalRow">
                <span>Subtotal</span>
                <span>{formatPrice(subAmount)}</span>
              </div>
              <div className="checkoutTotalRow">
                <span>Delivery fee</span>
                <span>{formatPrice(deliveryFee)}</span>
              </div>
              <div className="checkoutGrandTotal">
                <span>Total</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
            </div>

            <button className="checkoutPlaceOrder"
                    type="button" 
                    onClick={handlePlaceOrder}
                    disabled={isPlaceOrderPending || !cartData?.cartItems?.length || !user?.address}
                    >
              {isPlaceOrderPending ? "Processing your order" : "Place Order"}
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}