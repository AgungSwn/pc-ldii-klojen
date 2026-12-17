"use client";
import { useEffect, useState } from "react";
import type { Berita } from "@/lib/data";
import { sampul } from "@/lib/sampul";

export default function HeroSlider({ items }: { items: Berita[] }) {
  const [i, setI] = useState(0);
  const [jeda, setJeda] = useState(false);
  const n = Math.max(1, items.length);

  useEffect(() => {
    if (jeda) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [jeda, n]);

  return (
    <div className="slider" onMouseEnter={() => setJeda(true)} onMouseLeave={() => setJeda(false)}>
      {items.map((b, k) => {
        const c = sampul(b);
        return (
        <article key={b.slug} className={`slide ${c.className} ${k === i ? "slide--on" : ""}`} style={c.style} aria-hidden={k !== i}>
          <div className="slide__pattern" />
          <div className="slide__body">
            <span className="badge badge--gold">{b.kategori}</span>
            <h2><a href={`/berita/${b.slug}`}>{b.judul}</a></h2>
            <p>{b.ringkasan}</p>
            <span className="meta meta--light">{b.tanggal} · {b.penulis}</span>
          </div>
        </article>
        );
      })}
      <div className="slider__ctrl">
        <button aria-label="Sebelumnya" onClick={() => setI((i - 1 + n) % n)}>‹</button>
        <div className="slider__dots">
          {items.map((b, k) => (
            <button key={b.slug} aria-label={`Slide ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />
          ))}
        </div>
        <button aria-label="Berikutnya" onClick={() => setI((i + 1) % n)}>›</button>
      </div>
    </div>
  );
}
