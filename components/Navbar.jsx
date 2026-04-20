import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar card">
  <Link href="/">Hjem</Link>
  <Link href="/products">Produkter</Link>
</nav>
  );
}