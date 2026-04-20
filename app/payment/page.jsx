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
    <main style={{ padding: "2rem" }}>
      <Navbar />

      <section style={{ marginTop: "2rem" }}>
        {cart.length === 0 ? (
          <p>Kurven er tom.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} style={{ marginBottom: "1.5rem" }}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  style={{ width: 80, height: 80, objectFit: "cover" }}
                />
                <h3>{item.title}</h3>
                <p>{item.quantity} x {item.price} kr.</p>
              </div>
            ))}

            <h2>I alt: {total.toFixed(2)} kr.</h2>
            <button
              onClick={() => {
                alert("Fake betaling gennemført");
                clearCart();
              }}
            >
              Betal nu
            </button>
          </>
        )}
      </section>
    </main>
  );
}