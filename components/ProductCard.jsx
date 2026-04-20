"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <article className="product-card">
  <Link href={`/products/${product.id}`} className="product-thumb-wrap">
    <img
      src={product.thumbnail}
      alt={product.title}
      className="product-thumb"
    />
    {product.stock < 10 && <span className="badge">Få tilbage</span>}
  </Link>

  <div className="product-title">{product.title}</div>

  <div className="product-meta">
    <span className="price">{product.price} kr.</span>
    <span className="stock">Lager: {product.stock}</span>
  </div>

  <button className="btn btn-accent" onClick={() => addToCart(product)}>
    Læg i kurv
  </button>
</article>
  );
}