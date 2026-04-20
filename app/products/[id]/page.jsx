import Navbar from "@/components/Navbar";
import CartSummary from "@/components/CartSummary";
import { getProduct } from "@/lib/api";
import AddToCartButton from "./AddToCartButton.jsx";
import Link from "next/link";

export default async function ProductDetailsPage({ params }) {
    const { id } = await params;
  const product = await getProduct(id);


  return (
    <main style={{ padding: "2rem" }}>
      <Navbar />

      <div style={{ marginTop: "2rem" }}>
        <Link href="/products">{"< Tilbage"}</Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "2rem", marginTop: "2rem" }}>
        <section style={{ display: "flex", gap: "2rem" }}>
          <div>
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{ width: 300, height: 300, objectFit: "cover" }}
            />
          </div>

          <div>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>Pris: {product.price} kr.</p>
            <p>Rating: {product.rating}</p>
            <p>Lager: {product.stock}</p>
            <AddToCartButton product={product} />
          </div>
        </section>

        <CartSummary />
      </div>
    </main>
  );
}