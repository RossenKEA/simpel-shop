import Navbar from "@/components/Navbar";
import CartSummary from "@/components/CartSummary";
import { getProduct } from "@/lib/api";
import AddToCartButton from "./AddToCartButton.jsx";
import Link from "next/link";

export default async function ProductDetailsPage({ params }) {
    const { id } = await params;
  const product = await getProduct(id);


  return (
    <main className="page">
  <Navbar />

  <div className="detail-wrap">
    <section className="detail-main card">
      <Link href="/products" className="back-link">
        &lt; Tilbage
      </Link>

      <div className="detail-content">
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="detail-image"
          />

          {product.images?.length > 0 && (
            <div className="thumb-row">
              {product.images.slice(0, 3).map((img) => (
                <img
                  key={img}
                  src={img}
                  alt={product.title}
                  className="thumb-small"
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-description">{product.description}</p>

          <div className="detail-info">
            <div className="price">Pris: {product.price} kr.</div>
            <div className="rating">Rating: {product.rating} / 5</div>
            <div className="stock">Lager: {product.stock}</div>
            <div>Mærke: {product.brand}</div>
            <div>Kategori: {product.category}</div>
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>
    </section>

    <CartSummary />
  </div>
</main>
  );
}