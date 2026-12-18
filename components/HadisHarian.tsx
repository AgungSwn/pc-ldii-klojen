"use client";
import { useEffect, useState } from "react";
import { HADIS, indeksHarian } from "@/lib/hadis";

export default function HadisHarian({ awal }: { awal: number }) {
  const [i, setI] = useState(awal);

  // Halaman di-cache; hitung ulang di peramban agar hadis selalu sesuai tanggal hari ini (WIB).
  useEffect(() => { setI(indeksHarian()); }, []);

  const lain = () => {
    let n = i;
    while (n === i && HADIS.length > 1) n = Math.floor(Math.random() * HADIS.length);
    setI(n);
  };

  const h = HADIS[i];
  return (
    <section className="container">
      <div className="hadis" aria-live="polite">
        <div className="hadis__head">
          <div>
            <span className="eyebrow">Hadis Hari Ini</span>
            <h2>{h.tema}</h2>
          </div>
          <button type="button" className="hadis__btn" onClick={lain}>↻ Hadis lain</button>
        </div>
        <p className="hadis__arab" lang="ar" dir="rtl">{h.arab}</p>
        <p className="hadis__arti">“{h.arti}”</p>
        <p className="hadis__sumber">Dari {h.perawi} <span>·</span> <strong>{h.sumber}</strong></p>
      </div>
    </section>
  );
}
