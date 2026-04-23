"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Filters({ categories, category, q }) {
  const router = useRouter();

  function handleCategory(e) {
    const value = e.target.value;
    if (value) {
      router.push(`/products?category=${value}`);
    } else {
      router.push("/products");
    }
  }

  return (
    <form className="filters" action="/products">
      <select
        name="category"
        defaultValue={category}
        className="select"
        onChange={handleCategory}
      >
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
  );
}
