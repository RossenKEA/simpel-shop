import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="page">
  <Navbar />

  <section className="hero card">
    <div className="hero-content">
      <h1>Find dit næste drømmekøb</h1>
      <p>
        Søg produkter, opdag nye ting, og tilføj varer til din kurv med et simpelt shoppingflow.
      </p>
      <Link href="/products" className="btn btn-primary">
        Se produkter
      </Link>
    </div>
  </section>
</main>
  );
}