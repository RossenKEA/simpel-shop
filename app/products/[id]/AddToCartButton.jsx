"use client";

import { useCartStore } from "@/store/cartStore";

export default function AddToCartButton({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <button onClick={() => addToCart(product)}>
      Læg i kurv
    </button>
  );
}