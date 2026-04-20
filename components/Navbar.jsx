import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", border: "2px solid #6aa6ff", borderRadius: "8px" }}>
      <Link href="/" style={{ marginRight: "1rem" }}>Home</Link>
      <Link href="/products">Products</Link>
    </nav>
  );
}