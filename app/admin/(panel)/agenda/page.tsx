import TombolHapus from "@/components/admin/TombolHapus";
import { db, formatTanggal, siapkanSkema } from "@/lib/db";
import { hapusAgenda, simpanAgenda } from "../../actions";

type Baris = { id: number; tanggal: string; judul: string; tempat: string; jam: string; lewat: boolean };

export default async function KelolaAgenda({ searchParams }: {
  searchParams: Promise<{ ok?: string; hapus?: string; galat?: string; ubah?: string }>;
}) {
  const q = await searchParams;
  const sql = db();
  let rows: Baris[] = [];
  if (sql) {
    await siapkanSkema();
    rows = (await sql`select id, to_char(tanggal,'YYYY-MM-DD') as tanggal, judul, tempat, jam,
      tanggal < (now() at time zone 'Asia/Jakarta')::date as lewat
      from agenda order by tanggal desc, id desc`) as Baris[];
  }
  const e = rows.find((r) => r.id === Number(q.ubah));
  return (
    <>
      <h1 className="adm-h1">Agenda</h1>
      {q.ok && <p className="adm-alert">Agenda tersimpan.</p>}
      {q.hapus && <p className="adm-alert">Agenda dihapus.</p>}
      {q.galat && <p className="adm-alert adm-alert--err">Nama kegiatan dan tanggal wajib diisi.</p>}

      <form action={simpanAgenda} className="adm-form adm-card" key={e?.id ?? "baru"}>
        <h2>{e ? "Ubah agenda" : "Tambah agenda"}</h2>
        {e && <input type="hidden" name="id" value={e.id} />}
        <label>Nama kegiatan<input name="judul" defaultValue={e?.judul} required maxLength={200} /></label>
        <div className="adm-grid3">
          <label>Tanggal<input type="date" name="tanggal" defaultValue={e?.tanggal} required /></label>
          <label>Jam<input name="jam" defaultValue={e?.jam} placeholder="19.30 WIB" maxLength={40} /></label>
          <label>Tempat<input name="tempat" defaultValue={e?.tempat} maxLength={200} /></label>
        </div>
        <div className="adm-actions">
          <button className="adm-btn">{e ? "Simpan perubahan" : "Tambah"}</button>
          {e && <a href="/admin/agenda" className="adm-btn adm-btn--ghost">Batal</a>}
        </div>
      </form>

      <div className="adm-card adm-card--flush">
        {rows.length === 0 ? (
          <p className="adm-empty">Belum ada agenda.</p>
        ) : (
          <table className="adm-table">
            <thead><tr><th>Tanggal</th><th>Kegiatan</th><th>Tempat</th><th>Jam</th><th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={r.lewat ? "adm-faded" : ""}>
                  <td data-l="Tanggal">{formatTanggal(r.tanggal)}{r.lewat && <small> (lewat)</small>}</td>
                  <td data-l="Kegiatan" className="adm-strong">{r.judul}</td>
                  <td data-l="Tempat">{r.tempat}</td>
                  <td data-l="Jam">{r.jam}</td>
                  <td className="adm-row-act">
                    <a href={`/admin/agenda?ubah=${r.id}`} className="adm-btn adm-btn--ghost adm-btn--sm">Ubah</a>
                    <TombolHapus aksi={hapusAgenda} id={r.id} pesan={`Hapus agenda "${r.judul}"?`} />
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
