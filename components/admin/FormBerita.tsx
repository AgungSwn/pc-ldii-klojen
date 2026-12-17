import ImageField from "./ImageField";
import { simpanBerita } from "@/app/admin/actions";

export type DataBerita = {
  id?: number; judul: string; ringkasan: string; isi: string; kategori: string;
  penulis: string; tanggal: string; tema: number; gambar_url: string; terbit: boolean;
};

export const KATEGORI = ["Kegiatan", "Pendidikan", "Kesehatan", "Nasehat", "Opini", "Seputar LDII", "Organisasi", "Ekonomi", "Lingkungan"];
const WARNA = ["Hijau", "Biru laut", "Hijau daun", "Cokelat emas", "Hijau tua", "Hijau zaitun"];

export default function FormBerita({ b, galat }: { b: DataBerita; galat?: string }) {
  const kategori = KATEGORI.includes(b.kategori) ? KATEGORI : [b.kategori, ...KATEGORI];
  return (
    <form action={simpanBerita} className="adm-form adm-card">
      {b.id && <input type="hidden" name="id" value={b.id} />}
      {galat && <p className="adm-alert adm-alert--err">Judul wajib diisi.</p>}
      <label>Judul<input name="judul" defaultValue={b.judul} required maxLength={200} /></label>
      <div className="adm-grid3">
        <label>Kategori
          <select name="kategori" defaultValue={b.kategori}>{kategori.map((k) => <option key={k}>{k}</option>)}</select>
        </label>
        <label>Tanggal<input type="date" name="tanggal" defaultValue={b.tanggal} required /></label>
        <label>Penulis<input name="penulis" defaultValue={b.penulis} maxLength={80} /></label>
      </div>
      <label>Ringkasan <small>(tampil di beranda; kosongkan untuk diambil dari awal isi)</small>
        <textarea name="ringkasan" rows={2} defaultValue={b.ringkasan} maxLength={400} />
      </label>
      <label>Isi berita <small>(pisahkan paragraf dengan baris kosong)</small>
        <textarea name="isi" rows={14} defaultValue={b.isi} />
      </label>
      <div className="adm-grid2">
        <div className="adm-field">
          <span>Gambar sampul <small>(opsional)</small></span>
          <ImageField awal={b.gambar_url} />
        </div>
        <label>Warna sampul bila tanpa gambar
          <select name="tema" defaultValue={b.tema}>{WARNA.map((w, k) => <option key={w} value={k}>{w}</option>)}</select>
        </label>
      </div>
      <label className="adm-check"><input type="checkbox" name="terbit" defaultChecked={b.terbit} /> Tayangkan di situs</label>
      <div className="adm-actions">
        <button className="adm-btn">Simpan</button>
        <a href="/admin/berita" className="adm-btn adm-btn--ghost">Batal</a>
      </div>
    </form>
  );
}
