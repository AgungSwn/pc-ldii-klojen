import { neon } from "@neondatabase/serverless";
import { BERITA, type Berita } from "./data";

/**
 * Ambil berita terbaru. Jika DATABASE_URL (Neon) belum diisi,
 * pakai data contoh di lib/data.ts supaya beranda tetap tampil.
 */
export async function getBerita(): Promise<Berita[]> {
  const url = process.env.DATABASE_URL;
  if (!url) return BERITA;
  try {
    const sql = neon(url);
    const rows = (await sql`
      select slug, judul, ringkasan, kategori,
             to_char(tanggal, 'DD Mon YYYY') as tanggal,
             penulis, tema
      from berita
      order by tanggal desc
      limit 7`) as Berita[];
    return rows.length ? rows : BERITA;
  } catch (e) {
    console.error("Gagal mengambil berita dari Neon:", e);
    return BERITA;
  }
}
