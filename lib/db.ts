import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import {
  AGENDA, BERITA, PENGATURAN_AWAL,
  type Agenda, type Berita, type Galeri, type Pengaturan,
} from "./data";

/**
 * Koneksi Neon. Jika DATABASE_URL belum diisi, semua fungsi baca
 * memakai data contoh di lib/data.ts supaya situs tetap tampil.
 */
let _sql: NeonQueryFunction<false, false> | null = null;
export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!_sql) _sql = neon(url);
  return _sql;
}

/** Buat tabel otomatis (sekali per instance server). */
let _siap: Promise<void> | null = null;
export function siapkanSkema(): Promise<void> {
  const sql = db();
  if (!sql) return Promise.resolve();
  if (!_siap) {
    _siap = (async () => {
      await sql`create table if not exists berita (
        id serial primary key,
        slug text unique not null,
        judul text not null,
        ringkasan text not null,
        isi text,
        kategori text not null default 'Kegiatan',
        tanggal date not null default current_date,
        penulis text not null default 'Admin',
        tema int not null default 0,
        gambar_url text
      )`;
      await sql`alter table berita add column if not exists terbit boolean not null default true`;
      await sql`alter table berita add column if not exists dibuat timestamptz not null default now()`;
      await sql`create table if not exists agenda (
        id serial primary key,
        tanggal date not null,
        judul text not null,
        tempat text not null default '',
        jam text not null default ''
      )`;
      await sql`create table if not exists gambar (
        id serial primary key,
        tipe text not null,
        data text not null,
        dibuat timestamptz not null default now()
      )`;
      await sql`create table if not exists galeri (
        id serial primary key,
        judul text not null default '',
        gambar_url text not null,
        urutan int not null default 0,
        dibuat timestamptz not null default now()
      )`;
      await sql`create table if not exists pengaturan (
        kunci text primary key,
        nilai text not null default ''
      )`;
    })().catch((e) => {
      _siap = null;
      throw e;
    });
  }
  return _siap;
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatTanggal(iso: string) {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

type BarisBerita = {
  id: number; slug: string; judul: string; ringkasan: string; isi: string | null;
  kategori: string; tanggal: string; penulis: string; tema: number; gambar_url: string | null;
};

function keBerita(r: BarisBerita): Berita {
  return {
    slug: r.slug, judul: r.judul, ringkasan: r.ringkasan, isi: r.isi ?? "",
    kategori: r.kategori, tanggal: formatTanggal(r.tanggal), tanggalIso: r.tanggal,
    penulis: r.penulis, tema: r.tema, gambar: r.gambar_url,
  };
}

async function tabelKosong(tabel: "berita" | "agenda") {
  const sql = db()!;
  const r = tabel === "berita"
    ? await sql`select count(*)::int as n from berita`
    : await sql`select count(*)::int as n from agenda`;
  return (r[0] as { n: number }).n === 0;
}

/** Berita yang sudah tayang, terbaru dulu. */
export async function getBerita(limit = 7, kategori?: string): Promise<Berita[]> {
  const sql = db();
  const contoh = () => BERITA.filter((b) => !kategori || b.kategori === kategori).slice(0, limit);
  if (!sql) return contoh();
  try {
    await siapkanSkema();
    const rows = (kategori
      ? await sql`select id, slug, judul, ringkasan, isi, kategori, to_char(tanggal,'YYYY-MM-DD') as tanggal,
          penulis, tema, gambar_url from berita where terbit and kategori = ${kategori}
          order by tanggal desc, id desc limit ${limit}`
      : await sql`select id, slug, judul, ringkasan, isi, kategori, to_char(tanggal,'YYYY-MM-DD') as tanggal,
          penulis, tema, gambar_url from berita where terbit
          order by tanggal desc, id desc limit ${limit}`) as BarisBerita[];
    if (rows.length) return rows.map(keBerita);
    return (await tabelKosong("berita")) ? contoh() : [];
  } catch (e) {
    console.error("Gagal mengambil berita dari Neon:", e);
    return contoh();
  }
}

export async function getBeritaBySlug(slug: string): Promise<Berita | null> {
  const sql = db();
  const contoh = () => BERITA.find((b) => b.slug === slug) ?? null;
  if (!sql) return contoh();
  try {
    await siapkanSkema();
    const rows = (await sql`select id, slug, judul, ringkasan, isi, kategori, to_char(tanggal,'YYYY-MM-DD') as tanggal,
      penulis, tema, gambar_url from berita where terbit and slug = ${slug} limit 1`) as BarisBerita[];
    if (rows.length) return keBerita(rows[0]);
    return (await tabelKosong("berita")) ? contoh() : null;
  } catch (e) {
    console.error("Gagal mengambil berita:", e);
    return contoh();
  }
}

/** Agenda mulai hari ini (WIB), terdekat dulu. */
export async function getAgenda(limit = 4): Promise<Agenda[]> {
  const sql = db();
  if (!sql) return AGENDA;
  try {
    await siapkanSkema();
    const rows = (await sql`select id, to_char(tanggal,'YYYY-MM-DD') as tanggal, judul, tempat, jam from agenda
      where tanggal >= (now() at time zone 'Asia/Jakarta')::date
      order by tanggal asc, id asc limit ${limit}`) as { id: number; tanggal: string; judul: string; tempat: string; jam: string }[];
    if (rows.length) {
      return rows.map((r) => ({
        id: r.id, judul: r.judul, tempat: r.tempat, jam: r.jam,
        tgl: r.tanggal.slice(8, 10), bln: BULAN[Number(r.tanggal.slice(5, 7)) - 1],
      }));
    }
    return (await tabelKosong("agenda")) ? AGENDA : [];
  } catch (e) {
    console.error("Gagal mengambil agenda:", e);
    return AGENDA;
  }
}

export async function getGaleri(limit = 12): Promise<Galeri[]> {
  const sql = db();
  if (!sql) return [];
  try {
    await siapkanSkema();
    const rows = (await sql`select id, judul, gambar_url from galeri order by urutan asc, id desc limit ${limit}`) as
      { id: number; judul: string; gambar_url: string }[];
    return rows.map((r) => ({ id: r.id, judul: r.judul, gambar: r.gambar_url }));
  } catch (e) {
    console.error("Gagal mengambil galeri:", e);
    return [];
  }
}

export async function getPengaturan(): Promise<Pengaturan> {
  const sql = db();
  if (!sql) return PENGATURAN_AWAL;
  try {
    await siapkanSkema();
    const rows = (await sql`select kunci, nilai from pengaturan`) as { kunci: string; nilai: string }[];
    const hasil = { ...PENGATURAN_AWAL };
    for (const r of rows) {
      if (r.kunci in hasil) (hasil as Record<string, string>)[r.kunci] = r.nilai;
    }
    return hasil;
  } catch (e) {
    console.error("Gagal mengambil pengaturan:", e);
    return PENGATURAN_AWAL;
  }
}
