"use client"
import { useOrderById } from "@/hook/useOrder";
import { usePayment } from "@/hook/usePayment";
import { stripePromise } from "@/lib/stripe";
import { Elements, PaymentElement } from "@stripe/react-stripe-js";
import Link from "next/link";
import { useParams } from "next/navigation"

function PaymentPage() {
    const { orderId } = useParams<{orderId:string}>();
    const { orderData, isPending:isGetOrderPending } = useOrderById(Number(orderId));
    const { initializePay, clientSecret, isPending} = usePayment();

    if(!orderData) return <p>Order not found</p>;
    if(isGetOrderPending) return <p>Loading order...</p>;

    function handleInitializePayment(){
        const orderInfo = {
            orderId:orderData.id,
            amount: orderData.totalAmount
        }

        initializePay(orderInfo);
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
           <span aria-hidden="true">/</span>
          <span aria-current="page">Payment</span>
        </nav>

        <header className="checkoutHeading">
          <h1>Payment</h1>
          <p>Complete your order by proceed your payment.</p>
        </header>

         <div className="checkoutLayout">
            <div className="checkoutDetails">
                <h2>Order#{orderId}</h2>
                <h2>Total:{orderData.totalAmount}€</h2>
            </div>

            {!clientSecret && (
            <button
            onClick={handleInitializePayment}
            disabled={isPending}
            >
                {isPending ? "Loading..." : "Initialize Payment"}
            </button>
            )}

            { clientSecret && (
                <Elements stripe={stripePromise} options={{clientSecret}}>
                    <PaymentElement />
                </Elements>
                )
            }
         </div>
      </div>
    </main>
  )
}

export default PaymentPage;
