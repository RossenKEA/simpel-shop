const BASE_URL = "https://dummyjson.com";

export async function getProducts() {
  const res = await fetch(`${BASE_URL}/products?limit=0`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Kunne ikke hente produkter");
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Kunne ikke hente produkt");
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Kunne ikke hente kategorier");
  return res.json();
}

export async function getProductsByCategory(category) {
  const res = await fetch(`${BASE_URL}/products/category/${category}`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Kunne ikke hente kategori-produkter");
  return res.json();
}

export async function searchProducts(query) {
  const res = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Kunne ikke søge produkter");
  return res.json();
}