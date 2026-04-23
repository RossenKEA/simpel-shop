"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

export default function PaymentPage() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const [paid, setPaid] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="page">
      <Navbar />

      <section className="payment-box card">
        {paid ? (
          <div className="success-state">
            <div className="success-check">&#10003;</div>
            <h2>Betaling gennemført!</h2>
            <p>Tak for dit køb. Din ordre er registreret og behandles snarest.</p>
            <Link href="/products" className="btn btn-primary">
              Fortsæt med at handle
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="center" style={{ padding: "48px 20px" }}>
            <h2>Kurven er tom</h2>
            <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
              Tilføj nogle produkter først.
            </p>
            <Link href="/products" className="btn btn-primary">
              Se produkter
            </Link>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="payment-item">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="payment-thumb"
                />
                <div style={{ flex: 1 }}>
                  <strong>{item.title}</strong>
                  <div className="stock" style={{ marginTop: "4px" }}>
                    {item.quantity} × {item.price} kr.
                  </div>
                </div>
                <strong>{(item.quantity * item.price).toFixed(2)} kr.</strong>
              </div>
            ))}

            <div className="payment-total">
              <span>I alt at betale</span>
              <span>{total.toFixed(2)} kr.</span>
            </div>

            <div className="center">
              <button
                className="btn btn-accent"
                style={{ padding: "12px 40px", fontSize: "1rem" }}
                onClick={() => {
                  clearCart();
                  setPaid(true);
                }}
              >
                Betal nu
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
