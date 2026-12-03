import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export function EmptyCart() {
  return (
    <section className="emptyCart" aria-labelledby="empty-cart-title">
      <span className="emptyCartIcon" aria-hidden="true">
        <ShoppingBag size={28} strokeWidth={1.4} />
      </span>
      <p className="cartEyebrow">
        <span className="cartEyebrowLine" aria-hidden="true" />
        A table is waiting
      </p>
      <h2 id="empty-cart-title">Your cart is empty</h2>
      <p className="emptyCartText">
        There are plenty of lovely things on the menu. Find something that
        makes you hungry.
      </p>
      <Link className="emptyCartLink" href="/menu">
        Explore Menu
        <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}
