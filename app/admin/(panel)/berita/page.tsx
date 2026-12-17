import TombolHapus from "@/components/admin/TombolHapus";
import { db, formatTanggal, siapkanSkema } from "@/lib/db";
import { hapusBerita } from "../../actions";

type Baris = { id: number; slug: string; judul: string; kategori: string; tanggal: string; terbit: boolean };

export default async function DaftarBerita({ searchParams }: { searchParams: Promise<{ ok?: string; hapus?: string }> }) {
  const { ok, hapus } = await searchParams;
  const sql = db();
  let rows: Baris[] = [];
  if (sql) {
    await siapkanSkema();
    rows = (await sql`select id, slug, judul, kategori, to_char(tanggal,'YYYY-MM-DD') as tanggal, terbit
      from berita order by tanggal desc, id desc`) as Baris[];
  }
  return (
    <>
      <div className="adm-head">
        <h1 className="adm-h1">Berita</h1>
        <a href="/admin/berita/baru" className="adm-btn">+ Tulis berita</a>
      </div>
      {ok && <p className="adm-alert">Berita tersimpan.</p>}
      {hapus && <p className="adm-alert">Berita dihapus.</p>}
      <div className="adm-card adm-card--flush">
        {rows.length === 0 ? (
          <p className="adm-empty">Belum ada berita. Klik &quot;Tulis berita&quot; untuk menambah.</p>
        ) : (
          <table className="adm-table">
            <thead><tr><th>Judul</th><th>Kategori</th><th>Tanggal</th><th>Status</th><th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td data-l="Judul"><a href={`/admin/berita/${r.id}`} className="adm-strong">{r.judul}</a></td>
                  <td data-l="Kategori">{r.kategori}</td>
                  <td data-l="Tanggal">{formatTanggal(r.tanggal)}</td>
                  <td data-l="Status">{r.terbit ? <span className="adm-pill">Tayang</span> : <span className="adm-pill adm-pill--off">Draf</span>}</td>
                  <td className="adm-row-act">
                    {r.terbit && <a href={`/berita/${r.slug}`} target="_blank" className="adm-btn adm-btn--ghost adm-btn--sm">Lihat</a>}
                    <a href={`/admin/berita/${r.id}`} className="adm-btn adm-btn--ghost adm-btn--sm">Ubah</a>
                    <TombolHapus aksi={hapusBerita} id={r.id} pesan={`Hapus berita "${r.judul}"?`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
