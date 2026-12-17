"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";

const MENU = [
  { href: "/admin", label: "Ringkasan" },
  { href: "/admin/berita", label: "Berita" },
  { href: "/admin/agenda", label: "Agenda" },
  { href: "/admin/galeri", label: "Galeri" },
  { href: "/admin/pengaturan", label: "Kontak & Sosmed" },
];

export default function AdminNav() {
  const p = usePathname();
  const [buka, setBuka] = useState(false);
  return (
    <>
      <button className="adm-burger" onClick={() => setBuka(!buka)} aria-label="Menu">☰</button>
      <nav className={`adm-nav ${buka ? "adm-nav--on" : ""}`}>
        {MENU.map((m) => {
          const aktif = m.href === "/admin" ? p === "/admin" : p.startsWith(m.href);
          return (
            <a key={m.href} href={m.href} className={aktif ? "on" : ""} onClick={() => setBuka(false)}>{m.label}</a>
          );
        })}
      </nav>
    </>
  );
}
