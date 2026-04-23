import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartSummary from "@/components/CartSummary";
import Filters from "@/components/Filters";
import {
  getCategories,
  getProducts,
  getProductsByCategory,
  searchProducts,
} from "@/lib/api";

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
      <Filters categories={categories} category={category} q={q} />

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