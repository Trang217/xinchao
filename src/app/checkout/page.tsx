import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, PenLine } from "lucide-react";
import { featuredDishes } from "@/components/home/home-data";
import "./checkout.css";

const orderItems = [
  {
    name: "Phở Bò",
    quantity: 1,
    unitPrice: 16.5,
    total: 16.5,
    image: featuredDishes[0].image,
  },
  {
    name: "Bún Bò Huế",
    quantity: 2,
    unitPrice: 17.5,
    total: 35,
    image: featuredDishes[1].image,
  },
  {
    name: "Gỏi Cuốn",
    quantity: 1,
    unitPrice: 8.5,
    total: 8.5,
    image: featuredDishes[3].image,
  },
];

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(amount);

export default function CheckoutPage() {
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
                    defaultValue="Linh Nguyen"
                  />
                </label>
                <label className="checkoutField">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    defaultValue="linh.nguyen@example.com"
                  />
                </label>
                <label className="checkoutField">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    defaultValue="+49 151 23456789"
                  />
                </label>
              </div>
            </section>

            <section
              className="checkoutSection"
              aria-labelledby="delivery-title"
            >
              <div className="checkoutSectionHeading">
                <h2 id="delivery-title">Delivery address</h2>
                <a
                  className="checkoutEditLink"
                  href="#delivery-address-fields"
                  aria-label="Edit delivery address"
                >
                  <PenLine size={14} aria-hidden="true" />
                  Edit address
                </a>
              </div>
              <div
                className="checkoutFields"
                id="delivery-address-fields"
                tabIndex={-1}
              >
                <label className="checkoutField checkoutFieldWide">
                  <span>Street</span>
                  <input
                    type="text"
                    name="street"
                    autoComplete="address-line1"
                    defaultValue="Kaiserstraße"
                  />
                </label>
                <label className="checkoutField">
                  <span>House number</span>
                  <input
                    type="text"
                    name="houseNumber"
                    autoComplete="address-line2"
                    defaultValue="24"
                  />
                </label>
                <label className="checkoutField">
                  <span>Postal code</span>
                  <input
                    type="text"
                    name="postalCode"
                    autoComplete="postal-code"
                    defaultValue="60311"
                  />
                </label>
                <label className="checkoutField checkoutFieldWide">
                  <span>City</span>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    defaultValue="Frankfurt am Main"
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
              {orderItems.map((item) => (
                <li className="checkoutItem" key={item.name}>
                  <div className="checkoutItemImage">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="80px"
                    />
                  </div>
                  <div className="checkoutItemInfo">
                    <h3>{item.name}</h3>
                    <p>
                      Qty {item.quantity} <span aria-hidden="true">·</span>{" "}
                      {formatPrice(item.unitPrice)} each
                    </p>
                  </div>
                  <span className="checkoutItemPrice">
                    {formatPrice(item.total)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="checkoutTotals">
              <div className="checkoutTotalRow">
                <span>Subtotal</span>
                <span>{formatPrice(60)}</span>
              </div>
              <div className="checkoutTotalRow">
                <span>Delivery fee</span>
                <span>{formatPrice(1)}</span>
              </div>
              <div className="checkoutGrandTotal">
                <span>Total</span>
                <span>{formatPrice(61)}</span>
              </div>
            </div>

            <button className="checkoutPlaceOrder" type="button">
              Place Order
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}