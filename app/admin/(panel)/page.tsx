import { db, siapkanSkema } from "@/lib/db";
import { imporContoh } from "../actions";

export default async function Ringkasan({ searchParams }: { searchParams: Promise<{ impor?: string }> }) {
  const { impor } = await searchParams;
  const sql = db();
  let n = { berita: 0, agenda: 0, galeri: 0 };
  let galat = "";
  if (sql) {
    try {
      await siapkanSkema();
      const r = (await sql`select
        (select count(*)::int from berita) as berita,
        (select count(*)::int from agenda where tanggal >= (now() at time zone 'Asia/Jakarta')::date) as agenda,
        (select count(*)::int from galeri) as galeri`) as typeof n[];
      n = r[0];
    } catch (e) {
      galat = (e as Error).message;
    }
  }
  return (
    <>
      <h1 className="adm-h1">Assalamu&apos;alaikum, Admin</h1>
      {impor && <p className="adm-alert">Data contoh sudah dimasukkan. Silakan ubah atau hapus sesuai kebutuhan.</p>}
      {galat && <p className="adm-alert adm-alert--err">Gagal terhubung ke database: {galat}</p>}
      <div className="adm-stats">
        <a href="/admin/berita"><strong>{n.berita}</strong><span>Berita</span></a>
        <a href="/admin/agenda"><strong>{n.agenda}</strong><span>Agenda mendatang</span></a>
        <a href="/admin/galeri"><strong>{n.galeri}</strong><span>Foto galeri</span></a>
      </div>
      <div className="adm-card">
        <h2>Mulai cepat</h2>
        <div className="adm-actions">
          <a href="/admin/berita/baru" className="adm-btn">+ Tulis berita</a>
          <a href="/admin/agenda" className="adm-btn adm-btn--ghost">+ Tambah agenda</a>
          <a href="/admin/galeri" className="adm-btn adm-btn--ghost">+ Unggah foto</a>
          <a href="/admin/pengaturan" className="adm-btn adm-btn--ghost">Ubah kontak</a>
        </div>
        <p className="adm-muted" style={{ marginTop: 14 }}>
          Selama belum ada berita atau agenda di database, situs menampilkan data contoh.
          Begitu Anda menambah data sendiri, data contoh otomatis tidak tampil lagi.
        </p>
      </div>
      {sql && n.berita === 0 && (
        <div className="adm-card">
          <h2>Pakai data contoh sebagai awal?</h2>
          <p className="adm-muted">Memasukkan 7 berita dan 4 agenda contoh ke database supaya bisa langsung disunting.</p>
          <form action={imporContoh}><button className="adm-btn adm-btn--ghost">Masukkan data contoh</button></form>
        </div>
      )}
    </>
  );
}
