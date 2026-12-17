/* eslint-disable @next/next/no-img-element */
import ImageField from "@/components/admin/ImageField";
import TombolHapus from "@/components/admin/TombolHapus";
import { getGaleri } from "@/lib/db";
import { hapusGaleri, tambahGaleri } from "../../actions";

export default async function KelolaGaleri({ searchParams }: {
  searchParams: Promise<{ ok?: string; hapus?: string; galat?: string }>;
}) {
  const q = await searchParams;
  const foto = await getGaleri(200);
  return (
    <>
      <h1 className="adm-h1">Galeri</h1>
      {q.ok && <p className="adm-alert">Foto ditambahkan.</p>}
      {q.hapus && <p className="adm-alert">Foto dihapus.</p>}
      {q.galat && <p className="adm-alert adm-alert--err">Pilih gambar terlebih dahulu.</p>}
      <form action={tambahGaleri} className="adm-form adm-card">
        <h2>Tambah foto</h2>
        <ImageField wajib />
        <label>Keterangan <small>(opsional)</small><input name="judul" maxLength={200} /></label>
        <div className="adm-actions"><button className="adm-btn">Simpan ke galeri</button></div>
      </form>
      <p className="adm-muted">Tiga foto teratas tampil di beranda. Video utama diatur di menu Kontak &amp; Sosmed.</p>
      {foto.length === 0 ? (
        <div className="adm-card"><p className="adm-empty">Belum ada foto.</p></div>
      ) : (
        <div className="adm-gallery">
          {foto.map((g) => (
            <figure key={g.id} className="adm-card adm-card--flush">
              <img src={g.gambar} alt={g.judul} loading="lazy" />
              <figcaption>
                <span>{g.judul || <i className="adm-muted">Tanpa keterangan</i>}</span>
                <TombolHapus aksi={hapusGaleri} id={g.id} pesan="Hapus foto ini dari galeri?" />
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}
