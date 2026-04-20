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
    <main className="page">
  <Navbar />

  <div className="layout">
    <section className="products-panel card">
      <div className="filters">
        <form>
          <select name="category" defaultValue={category} className="select">
            <option value="">Alle kategorier</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </form>

        <form className="filters">
  <select name="category" defaultValue={category} className="select">
    <option value="">Alle kategorier</option>
    {categories.map((cat) => (
      <option key={cat.slug} value={cat.slug}>
        {cat.name}
      </option>
    ))}
  </select>

  <div className="search-form">
    <input
      type="text"
      name="q"
      placeholder="Søg i alle produkter"
      defaultValue={q}
      className="input"
    />
    <button type="submit" className="btn btn-primary">
      Søg
    </button>
  </div>

  <Link href="/products" className="btn">
    Nulstil
  </Link>
</form>


      </div>

      <p className="results-count">{products.length} items</p>

      <div className="product-grid">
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