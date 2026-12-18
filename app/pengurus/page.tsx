import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PENGURUS } from "@/lib/data";

export const metadata: Metadata = { title: "Susunan Pengurus — PC LDII Klojen Kota Malang" };

function inisial(nama: string) {
  return nama.split(/\s+/).slice(0, 2).map((k) => k[0]).join("").toUpperCase();
}

export default function SusunanPengurus() {
  return (
    <>
      <Header />
      <section className="page-head">
        <div className="container">
          <div className="crumb"><a href="/">Beranda</a> / <span>Susunan Pengurus</span></div>
          <h1>Susunan Pengurus</h1>
          <p>Pengurus Harian Pimpinan Cabang LDII Kecamatan Klojen Kota Malang.</p>
        </div>
      </section>
      <main className="container pengurus">
        <div className="pengurus__grid">
          {PENGURUS.map((p, i) => (
            <article key={p.jabatan} className={`pengurus__kartu${i < 2 ? " pengurus__kartu--utama" : ""}`}>
              <div className="pengurus__avatar">{inisial(p.nama)}</div>
              <span className="pengurus__jabatan">{p.jabatan}</span>
              <h2 className="pengurus__nama">{p.nama}</h2>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
