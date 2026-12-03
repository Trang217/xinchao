import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import type { OrderSummaryDisplay } from "./cart-types";

export function OrderSummary({
  subtotal,
  deliveryFee,
  total,
}: OrderSummaryDisplay) {
  return (
    <aside className="orderSummary" aria-labelledby="order-summary-title">
      <p className="summaryEyebrow">Almost time to eat</p>
      <h2 id="order-summary-title">Order Summary</h2>

      <div className="summaryRows">
        <div className="summaryRow">
          <span>Subtotal</span>
          <span>{subtotal}</span>
        </div>
        <div className="summaryRow">
          <span>Delivery fee</span>
          <span>{deliveryFee}</span>
        </div>
      </div>

      <div className="summaryTotal">
        <span>Total</span>
        <span>{total}</span>
      </div>

      <button
        className="checkoutButton"
        type="button"
        aria-disabled="true"
        title="Checkout (visual placeholder)"
      >
        Proceed to Checkout
        <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <p className="checkoutPlaceholderNote">
        Checkout is a visual placeholder.
      </p>

      <p className="summaryPrivacy">
        <LockKeyhole size={13} aria-hidden="true" />
        A little care in every order.
      </p>
      <Link className="summaryContinueLink" href="/menu">
        Continue Shopping
      </Link>
    </aside>
  );
}
