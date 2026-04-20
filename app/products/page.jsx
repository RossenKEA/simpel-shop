import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartSummary from "@/components/CartSummary";
import {
  getCategories,
  getProducts,
  getProductsByCategory,
  searchProducts,
} from "@/lib/api";
import Link from "next/link";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const category = params.category || "";
  const q = params.q || "";

  const categories = await getCategories();

  let data;

  if (q) {
    data = await searchProducts(q);
  } else if (category) {
    data = await getProductsByCategory(category);
  } else {
    data = await getProducts();
  }

  const products = data.products || [];

  return (
    <main style={{ padding: "2rem" }}>
      <Navbar />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "2rem", marginTop: "2rem" }}>
        <section>
          <form style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <select name="category" defaultValue={category}>
              <option value="">Alle kategorier</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="q"
              placeholder="Søg i alle produkter"
              defaultValue={q}
            />

            <button type="submit">Søg</button>
            <Link href="/products">Nulstil</Link>
          </form>

          <p>{products.length} items</p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <CartSummary />
      </div>
    </main>
  );
}