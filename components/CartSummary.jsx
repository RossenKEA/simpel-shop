"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function CartSummary() {
  const cart = useCartStore((state) => state.cart);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <aside className="cart-box">
  <h2>Kurv</h2>

  {cart.length === 0 ? (
    <p>Kurven er tom</p>
  ) : (
    <>
      <div className="cart-items-scroll">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-row">
              <strong>{item.title}</strong>
              <span>{item.quantity}x</span>
            </div>
            <div className="cart-row">
              <span>{item.price} kr.</span>
              <span>{item.price * item.quantity} kr.</span>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">Total: {total.toFixed(2)} kr.</div>

      <Link href="/payment" className="btn btn-primary btn-full">
        Gå til betaling
      </Link>
    </>
  )}
</aside>
  );
}