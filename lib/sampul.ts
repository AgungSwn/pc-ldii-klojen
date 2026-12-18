import type { CSSProperties } from "react";

/** Hanya izinkan gambar dari situs sendiri atau http(s). */
export function urlAman(u?: string | null): string | null {
  if (!u) return null;
  const s = u.trim();
  if (s.startsWith("/api/gambar/") || s.startsWith("/foto/") || /^https?:\/\//i.test(s)) return s;
  return null;
}

/** Kelas & gaya untuk sampul berita: gambar jika ada, jika tidak gradasi warna tema. */
export function sampul(b: { tema: number; gambar?: string | null }): { className: string; style?: CSSProperties } {
  const g = urlAman(b.gambar);
  const className = `cover-${((b.tema % 6) + 6) % 6}${g ? " has-img" : ""}`;
  return g ? { className, style: { backgroundImage: `url("${encodeURI(g).replace(/"/g, "%22")}")` } } : { className };
}

/** Ambil ID video dari tautan YouTube (youtu.be, watch?v=, shorts, embed, live). */
export function idYoutube(u?: string | null): string | null {
  if (!u) return null;
  const m = u.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
