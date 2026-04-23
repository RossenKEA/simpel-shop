import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="page">
      <Navbar />
      <section className="hero card">
        <div className="hero-content">
          <span className="hero-badge">Ny kollektion 2025</span>
          <h1>Find dit næste <span className="hero-accent">drømmekøb</span></h1>
          <p>
            Tusindvis af produkter klar til dig. Filtrer efter kategori, søg og tilføj til kurven med ét klik.
          </p>
          <Link href="/products" className="btn btn-primary">
            Udforsk produkter &rarr;
          </Link>
        </div>
      </section>
    </main>
  );
}
