"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { buatSesi, cekKredensial, hapusSesi, wajibAdmin } from "@/lib/auth";
import { db, siapkanSkema } from "@/lib/db";
import { AGENDA, BERITA, PENGATURAN_AWAL } from "@/lib/data";
import { urlAman } from "@/lib/sampul";

/* ---------- util ---------- */
function teks(f: FormData, k: string, maks = 500) {
  return String(f.get(k) ?? "").trim().slice(0, maks);
}

function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "berita";
}

function tanggalValid(s: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
}

async function siap() {
  await wajibAdmin();
  const sql = db();
  if (!sql) throw new Error("DATABASE_URL belum diisi di Vercel.");
  await siapkanSkema();
  return sql;
}

function segarkan() {
  revalidatePath("/", "layout");
}

/* ---------- login ---------- */
export async function login(
  _: { galat: string; user: string } | null, f: FormData,
): Promise<{ galat: string; user: string } | null> {
  const user = teks(f, "username", 100);
  const pass = String(f.get("password") ?? "");
  if (!cekKredensial(user, pass)) {
    await new Promise((r) => setTimeout(r, 800));
    return { galat: "Nama pengguna atau kata sandi salah.", user };
  }
  await buatSesi();
  redirect("/admin");
}

export async function logout() {
  await hapusSesi();
  redirect("/admin/login");
}

/* ---------- berita ---------- */
export async function simpanBerita(f: FormData) {
  const sql = await siap();
  const id = Number(f.get("id")) || null;
  const judul = teks(f, "judul", 200);
  const ringkasan = teks(f, "ringkasan", 400);
  const isi = teks(f, "isi", 50000);
  const kategori = teks(f, "kategori", 60) || "Kegiatan";
  const penulis = teks(f, "penulis", 80) || "Admin";
  const tanggal = tanggalValid(teks(f, "tanggal", 10)) ?? new Date().toISOString().slice(0, 10);
  const tema = Math.max(0, Math.min(5, Number(f.get("tema")) || 0));
  const gambar = urlAman(teks(f, "gambar_url", 1000));
  const terbit = f.get("terbit") === "on";
  if (!judul) redirect(id ? `/admin/berita/${id}?galat=judul` : "/admin/berita/baru?galat=judul");
  const ring = ringkasan || isi.replace(/\s+/g, " ").slice(0, 200);

  if (id) {
    await sql`update berita set judul=${judul}, ringkasan=${ring}, isi=${isi}, kategori=${kategori},
      penulis=${penulis}, tanggal=${tanggal}, tema=${tema}, gambar_url=${gambar}, terbit=${terbit}
      where id=${id}`;
  } else {
    let slug = slugify(judul);
    const ada = (await sql`select slug from berita where slug = ${slug} or slug like ${slug + "-%"}`) as { slug: string }[];
    if (ada.some((r) => r.slug === slug)) slug = `${slug}-${ada.length + 1}`;
    await sql`insert into berita (slug, judul, ringkasan, isi, kategori, penulis, tanggal, tema, gambar_url, terbit)
      values (${slug}, ${judul}, ${ring}, ${isi}, ${kategori}, ${penulis}, ${tanggal}, ${tema}, ${gambar}, ${terbit})`;
  }
  segarkan();
  redirect("/admin/berita?ok=1");
}

export async function hapusBerita(f: FormData) {
  const sql = await siap();
  const id = Number(f.get("id"));
  if (id) await sql`delete from berita where id = ${id}`;
  segarkan();
  redirect("/admin/berita?hapus=1");
}

/* ---------- agenda ---------- */
export async function simpanAgenda(f: FormData) {
  const sql = await siap();
  const id = Number(f.get("id")) || null;
  const judul = teks(f, "judul", 200);
  const tanggal = tanggalValid(teks(f, "tanggal", 10));
  const tempat = teks(f, "tempat", 200);
  const jam = teks(f, "jam", 40);
  if (!judul || !tanggal) redirect("/admin/agenda?galat=1");
  if (id) {
    await sql`update agenda set judul=${judul}, tanggal=${tanggal}, tempat=${tempat}, jam=${jam} where id=${id}`;
  } else {
    await sql`insert into agenda (judul, tanggal, tempat, jam) values (${judul}, ${tanggal}, ${tempat}, ${jam})`;
  }
  segarkan();
  redirect("/admin/agenda?ok=1");
}

export async function hapusAgenda(f: FormData) {
  const sql = await siap();
  const id = Number(f.get("id"));
  if (id) await sql`delete from agenda where id = ${id}`;
  segarkan();
  redirect("/admin/agenda?hapus=1");
}

/* ---------- galeri ---------- */
function idGambar(url: string | null) {
  const m = url?.match(/^\/api\/gambar\/(\d+)$/);
  return m ? Number(m[1]) : null;
}

export async function tambahGaleri(f: FormData) {
  const sql = await siap();
  const judul = teks(f, "judul", 200);
  const gambar = urlAman(teks(f, "gambar_url", 1000));
  if (!gambar) redirect("/admin/galeri?galat=1");
  await sql`insert into galeri (judul, gambar_url) values (${judul}, ${gambar})`;
  segarkan();
  redirect("/admin/galeri?ok=1");
}

export async function hapusGaleri(f: FormData) {
  const sql = await siap();
  const id = Number(f.get("id"));
  if (id) {
    const r = (await sql`delete from galeri where id = ${id} returning gambar_url`) as { gambar_url: string }[];
    const gid = idGambar(r[0]?.gambar_url ?? null);
    if (gid) {
      const dipakai = await sql`select 1 from berita where gambar_url = ${"/api/gambar/" + gid} limit 1`;
      if (!dipakai.length) await sql`delete from gambar where id = ${gid}`;
    }
  }
  segarkan();
  redirect("/admin/galeri?hapus=1");
}

/* ---------- pengaturan ---------- */
export async function simpanPengaturan(f: FormData) {
  const sql = await siap();
  for (const k of Object.keys(PENGATURAN_AWAL)) {
    const v = teks(f, k, 500);
    await sql`insert into pengaturan (kunci, nilai) values (${k}, ${v})
      on conflict (kunci) do update set nilai = excluded.nilai`;
  }
  segarkan();
  redirect("/admin/pengaturan?ok=1");
}

/* ---------- data contoh ---------- */
const BLN: Record<string, string> = {
  Januari: "01", Februari: "02", Maret: "03", April: "04", Mei: "05", Juni: "06",
  Juli: "07", Agustus: "08", September: "09", Oktober: "10", November: "11", Desember: "12",
};

export async function imporContoh() {
  const sql = await siap();
  for (const b of BERITA) {
    const [d, m, y] = b.tanggal.split(" ");
    const tgl = `${y}-${BLN[m] ?? "01"}-${d.padStart(2, "0")}`;
    await sql`insert into berita (slug, judul, ringkasan, isi, kategori, penulis, tanggal, tema)
      values (${b.slug}, ${b.judul}, ${b.ringkasan}, ${b.ringkasan}, ${b.kategori}, ${b.penulis}, ${tgl}, ${b.tema})
      on conflict (slug) do nothing`;
  }
  const ada = (await sql`select count(*)::int as n from agenda`) as { n: number }[];
  if (ada[0].n === 0) {
    const hari = new Date();
    for (const [k, a] of AGENDA.entries()) {
      const t = new Date(hari.getTime() + (4 + k * 7) * 86400000).toISOString().slice(0, 10);
      await sql`insert into agenda (judul, tanggal, tempat, jam) values (${a.judul}, ${t}, ${a.tempat}, ${a.jam})`;
    }
  }
  segarkan();
  redirect("/admin?impor=1");
}
