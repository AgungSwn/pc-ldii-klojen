import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import KartuBerita from "@/components/KartuBerita";
import { getBerita } from "@/lib/db";

export const metadata: Metadata = { title: "Berita & Kegiatan — PC LDII Klojen Kota Malang" };

const RUBRIK = ["Kegiatan", "Pendidikan", "Kesehatan", "Nasehat", "Opini", "Seputar LDII"];

export default async function DaftarBerita({ searchParams }: { searchParams: Promise<{ kategori?: string }> }) {
  const { kategori } = await searchParams;
  const k = kategori?.slice(0, 60);
  const berita = await getBerita(60, k);
  return (
    <>
      <Header />
      <section className="page-head">
        <div className="container">
          <div className="crumb"><a href="/">Beranda</a> / <span>Berita</span></div>
          <h1>{k ? `Rubrik ${k}` : "Berita & Kegiatan"}</h1>
          <p>Kabar terbaru kegiatan PC LDII Kecamatan Klojen dan PAC se-Klojen.</p>
        </div>
      </section>
      <main className="container">
        <nav className="chips">
          <a href="/berita" className={!k ? "on" : ""}>Semua</a>
          {RUBRIK.map((r) => (
            <a key={r} href={`/berita?kategori=${encodeURIComponent(r)}`} className={k === r ? "on" : ""}>{r}</a>
          ))}
        </nav>
        {berita.length === 0 ? (
          <p className="meta" style={{ margin: "30px 0 80px" }}>Belum ada berita di rubrik ini.</p>
        ) : (
          <div className="list-grid">{berita.map((b) => <KartuBerita key={b.slug} b={b} />)}</div>
        )}
      </main>
      <Footer />
    </>
  );
}
