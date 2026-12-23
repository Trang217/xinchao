import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
const DELIVERY_FEE = 1;
export function OrderSummary({
  totalAmount,
}: {totalAmount:number}) {
  return (
    <aside className="orderSummary" aria-labelledby="order-summary-title">
      <p className="summaryEyebrow">Almost time to eat</p>
      <h2 id="order-summary-title">Order Summary</h2>

      <div className="summaryRows">
        <div className="summaryRow">
          <span>Subtotal</span>
          <span>{totalAmount}€</span>
        </div>
        <div className="summaryRow">
          <span>Delivery fee</span>
          <span>{DELIVERY_FEE}€</span>
        </div>
      </div>

      <div className="summaryTotal">
        <span>Total</span>
        <span>{totalAmount > 0 ? totalAmount + DELIVERY_FEE: 0}€</span>
      </div>

      <Link href="/checkout">
      <button
        className="checkoutButton"
        type="button"
        aria-disabled="true"
        title="Checkout (visual placeholder)"
      >
        Proceed to Checkout
        <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
      </button>
      </Link>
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
