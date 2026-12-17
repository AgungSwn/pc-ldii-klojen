"use client";
import { useEffect, useState } from "react";
import { MENU } from "@/lib/data";
import Logo from "./Logo";

function hariIni() {
  return new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  });
}

export default function Header() {
  const [buka, setBuka] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [tgl, setTgl] = useState("");

  useEffect(() => {
    setTgl(hariIni());
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = buka ? "hidden" : "";
  }, [buka]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span>{tgl || "\u00a0"}</span>
          <div className="topbar__links">
            <a href="/#jadwal">Jadwal Salat</a>
            <a href="#">Hitung Zakat</a>
            <a href="#">Kirim Berita</a>
            <span className="topbar__sosmed">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="YouTube">YT</a>
              <a href="#" aria-label="Facebook">FB</a>
            </span>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <div className="container header__inner">
          <Logo />
          <nav className="nav" aria-label="Menu utama">
            {MENU.map((m) =>
              m.anak ? (
                <div className="nav__item nav__item--drop" key={m.label}>
                  <button className="nav__link">
                    {m.label}
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
                  </button>
                  <div className="nav__drop">
                    {m.anak.map((a) => (
                      <a key={a.label} href={a.href}>{a.label}</a>
                    ))}
                  </div>
                </div>
              ) : (
                <a className={`nav__link${m.href === "/quran" ? " nav__link--sorot" : ""}`} href={m.href} key={m.label}>{m.label}</a>
              )
            )}
          </nav>
          <div className="header__actions">
            <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
              <input type="search" placeholder="Cari berita…" aria-label="Cari berita" />
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" /></svg>
            </form>
            <button className={`burger ${buka ? "burger--open" : ""}`} aria-label="Buka menu" aria-expanded={buka} onClick={() => setBuka(!buka)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${buka ? "drawer--open" : ""}`} onClick={() => setBuka(false)}>
        <aside className="drawer__panel" onClick={(e) => e.stopPropagation()}>
          <div className="drawer__head">
            <Logo light />
            <button className="drawer__close" aria-label="Tutup menu" onClick={() => setBuka(false)}>×</button>
          </div>
          <input className="drawer__search" type="search" placeholder="Cari berita…" />
          {MENU.map((m) =>
            m.anak ? (
              <div key={m.label} className="drawer__group">
                <button className="drawer__link" onClick={() => setSub(sub === m.label ? null : m.label)}>
                  {m.label}<span>{sub === m.label ? "−" : "+"}</span>
                </button>
                <div className={`drawer__sub ${sub === m.label ? "drawer__sub--open" : ""}`}>
                  {m.anak.map((a) => (
                    <a key={a.label} href={a.href} onClick={() => setBuka(false)}>{a.label}</a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={m.label} className={`drawer__link${m.href === "/quran" ? " drawer__link--sorot" : ""}`} href={m.href} onClick={() => setBuka(false)}>{m.label}</a>
            )
          )}
        </aside>
      </div>
    </>
  );
}
