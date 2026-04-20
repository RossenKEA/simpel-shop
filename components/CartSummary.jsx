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
    <aside style={{ border: "2px solid #6aa6ff", padding: "1rem", borderRadius: "10px" }}>
      <h2>Kurv</h2>

      {cart.length === 0 ? (
        <p>Kurven er tom</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} style={{ marginBottom: "0.75rem" }}>
              <p>{item.title}</p>
              <p>{item.quantity} x {item.price} kr.</p>
            </div>
          ))}

          <h3>Total: {total.toFixed(2)} kr.</h3>
          <Link href="/payment">Gå til betaling</Link>
        </>
      )}
    </aside>
  );
}