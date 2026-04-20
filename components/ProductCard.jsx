"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <article style={{ border: "2px solid #e58b3a", padding: "1rem", borderRadius: "10px" }}>
      <Link href={`/products/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover" }}
        />
      </Link>

      <h3>{product.title}</h3>
      <p>{product.price} kr.</p>
      <p>Lager: {product.stock}</p>

      <button onClick={() => addToCart(product)}>
        Læg i kurv
      </button>
    </article>
  );
}