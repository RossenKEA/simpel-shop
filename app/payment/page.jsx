"use client";

import Navbar from "@/components/Navbar";
import { useCartStore } from "@/store/cartStore";

export default function PaymentPage() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="page">
  <Navbar />

  <section className="payment-box card">
    {cart.length === 0 ? (
      <div className="center">
        <h2>Kurven er tom</h2>
        <p>Tilføj nogle produkter først.</p>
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
              <div className="stock">
                {item.quantity} x {item.price} kr.
              </div>
            </div>

            <strong>{item.quantity * item.price} kr.</strong>
          </div>
        ))}

        <div className="payment-total">
          I alt at betale: {total.toFixed(2)} kr.
        </div>

        <div className="center">
          <button
            className="btn btn-accent"
            onClick={() => {
              alert("Fake betaling gennemført");
              clearCart();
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