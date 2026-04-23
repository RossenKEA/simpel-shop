"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar card">
      <Link href="/" className="navbar-brand">
        <span className="brand-logo">S</span>
        SimpelShop
      </Link>
      <div className="navbar-links">
        <Link href="/">Hjem</Link>
        <Link href="/products">Produkter</Link>
        <Link href="/payment" className="btn btn-primary">
          Kurv ({itemCount})
        </Link>
      </div>
    </nav>
  );
}
