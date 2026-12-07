import type { Metadata } from "next";
import { OrderForm } from "@/components/cart/OrderForm";

export const metadata: Metadata = {
  title: "Your Order",
  description: "Review your Kandyan order and send it to us on WhatsApp. We confirm pricing and delivery.",
  alternates: { canonical: "/order" },
  robots: { index: false },
};

export default function OrderPage() {
  return (
    <section className="grain py-14 sm:py-20">
      <div className="wrap">
        <p className="eyebrow text-gilt">Checkout</p>
        <h1 className="display mt-4 text-[clamp(44px,6vw,80px)] font-medium">
          Your <em className="text-gilt">order.</em>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-cocoa/70">
          Check your bottles, add your details and send. Your order opens in WhatsApp, ready to send to Kandyan. We reply with
          pricing and a delivery date. Nothing is charged online.
        </p>
        <OrderForm />
      </div>
    </section>
  );
}
