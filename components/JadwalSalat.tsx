"use client";
import { useEffect, useState } from "react";

type Waktu = { nama: string; jam: string };
const URUT: [string, string][] = [
  ["Imsak", "Imsak"], ["Fajr", "Subuh"], ["Sunrise", "Terbit"], ["Dhuhr", "Zuhur"],
  ["Asr", "Asar"], ["Maghrib", "Magrib"], ["Isha", "Isya"],
];
// Perkiraan waktu Kota Malang (cadangan bila API tidak bisa dihubungi)
const CADANGAN: Waktu[] = [
  { nama: "Imsak", jam: "03:39" }, { nama: "Subuh", jam: "03:49" }, { nama: "Terbit", jam: "05:08" },
  { nama: "Zuhur", jam: "11:31" }, { nama: "Asar", jam: "14:56" }, { nama: "Magrib", jam: "17:49" },
  { nama: "Isya", jam: "19:03" },
];

function menit(j: string) { const [h, m] = j.split(":").map(Number); return h * 60 + m; }

export default function JadwalSalat() {
  const [waktu, setWaktu] = useState<Waktu[]>(CADANGAN);
  const [hijri, setHijri] = useState("");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
      setNow(d.getHours() * 60 + d.getMinutes());
    };
    tick();
    const t = setInterval(tick, 30000);
    // Metode 20 = Kemenag RI
    fetch("https://api.aladhan.com/v1/timingsByCity?city=Malang&country=Indonesia&method=20")
      .then((r) => r.json())
      .then((j) => {
        const t = j?.data?.timings;
        if (t) setWaktu(URUT.map(([k, nama]) => ({ nama, jam: String(t[k]).slice(0, 5) })));
        const h = j?.data?.date?.hijri;
        if (h) setHijri(`${h.day} ${h.month.en} ${h.year} H`);
      })
      .catch(() => {});
    return () => clearInterval(t);
  }, []);

  const wajib = waktu.filter((w) => !["Imsak", "Terbit"].includes(w.nama));
  const berikut = now === null ? null : wajib.find((w) => menit(w.jam) > now) ?? wajib[0];

  return (
    <div className="card jadwal" id="jadwal">
      <div className="jadwal__head">
        <div>
          <h3>Jadwal Salat</h3>
          <span>Kota Malang &amp; sekitarnya{hijri ? ` · ${hijri}` : ""}</span>
        </div>
        {berikut && (
          <div className="jadwal__next">
            <small>Berikutnya</small>
            <strong>{berikut.nama} {berikut.jam}</strong>
          </div>
        )}
      </div>
      <ul className="jadwal__list">
        {waktu.map((w) => (
          <li key={w.nama} className={berikut?.nama === w.nama ? "on" : ""}>
            <span>{w.nama}</span><b>{w.jam}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
