import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getBerita, getBeritaBySlug } from "@/lib/db";
import { sampul } from "@/lib/sampul";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const b = await getBeritaBySlug((await params).slug);
  if (!b) return { title: "Berita tidak ditemukan" };
  return {
    title: `${b.judul} — PC LDII Klojen`,
    description: b.ringkasan,
    openGraph: { title: b.judul, description: b.ringkasan, images: b.gambar ? [b.gambar] : undefined },
  };
}

export default async function BacaBerita({ params }: P) {
  const { slug } = await params;
  const b = await getBeritaBySlug(slug);
  if (!b) notFound();
  const lain = (await getBerita(6)).filter((x) => x.slug !== b.slug).slice(0, 5);
  const isi = (b.isi || b.ringkasan).split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  const c = sampul(b);
  const rata = (t: string) => t.replace(/\s+/g, " ").trim();
  const tampilLead = !!b.isi && !!b.ringkasan && !rata(b.isi).startsWith(rata(b.ringkasan)) && rata(b.isi) !== rata(b.ringkasan);
  return (
    <>
      <Header />
      <section className="page-head">
        <div className="container">
          <div className="crumb">
            <a href="/">Beranda</a> / <a href="/berita">Berita</a> /
            <a href={`/berita?kategori=${encodeURIComponent(b.kategori)}`}>{b.kategori}</a>
          </div>
          <h1>{b.judul}</h1>
          <div className="artikel__meta"><span className="badge badge--gold">{b.kategori}</span>{b.tanggal} · {b.penulis}</div>
        </div>
      </section>
      <main className="container artikel-wrap">
        <article>
          <div className={`artikel__cover ${c.className}`} style={c.style}><div className="slide__pattern" /></div>
          {tampilLead && <p className="artikel__lead">{b.ringkasan}</p>}
          <div className="artikel__isi">{isi.map((p, k) => <p key={k}>{p}</p>)}</div>
        </article>
        <aside className="sidebar">
          <div className="card">
            <h3 className="card__title">Berita Lainnya</h3>
            <ol className="popular">
              {lain.map((x, k) => (
                <li key={x.slug}><span>{String(k + 1).padStart(2, "0")}</span><a href={`/berita/${x.slug}`}>{x.judul}</a></li>
              ))}
            </ol>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
