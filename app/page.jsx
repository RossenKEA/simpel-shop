import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <Navbar />

      <section style={{ marginTop: "2rem" }}>
        <h1>Lorem Ipsum</h1>
        <Link href="/products">Se produkter</Link>
      </section>
    </main>
  );
}