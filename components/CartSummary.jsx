"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function CartSummary() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className="cart-box">
      <h2>Din kurv</h2>

      {cart.length === 0 ? (
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Kurven er tom</p>
      ) : (
        <>
          <div className="cart-items-scroll">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-item-thumb"
                />
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price">{item.quantity} × {item.price} kr.</div>
                </div>
                <div className="cart-item-total">
                  {(item.price * item.quantity).toFixed(0)} kr.
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="cart-remove-btn"
                  aria-label="Fjern vare"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <span>Total</span>
            <span>{total.toFixed(2)} kr.</span>
          </div>

          <Link href="/payment" className="btn btn-primary btn-full" style={{ marginTop: "14px" }}>
            Gå til betaling
          </Link>
        </>
      )}
    </aside>
  );
}
