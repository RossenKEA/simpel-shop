"use client";

import { useCartStore } from "@/store/cartStore";

export default function AddToCartButton({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <button
      className="btn btn-accent"
      style={{ padding: "14px 32px", fontSize: "1rem" }}
      onClick={() => addToCart(product)}
    >
      Læg i kurv
    </button>
  );
}
