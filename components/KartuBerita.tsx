import type { Berita } from "@/lib/data";
import { sampul } from "@/lib/sampul";

export default function KartuBerita({ b }: { b: Berita }) {
  const c = sampul(b);
  return (
    <article className="news">
      <a href={`/berita/${b.slug}`} className={`news__img ${c.className}`} style={c.style}>
        <div className="slide__pattern" />
        <span className="badge">{b.kategori}</span>
      </a>
      <div className="news__body">
        <h3><a href={`/berita/${b.slug}`}>{b.judul}</a></h3>
        <p>{b.ringkasan}</p>
        <span className="meta">{b.tanggal} · {b.penulis}</span>
      </div>
    </article>
  );
}
