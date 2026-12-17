import { getPengaturan } from "@/lib/db";
import { simpanPengaturan } from "../../actions";

export default async function Pengaturan({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { ok } = await searchParams;
  const p = await getPengaturan();
  return (
    <>
      <h1 className="adm-h1">Kontak &amp; Sosial Media</h1>
      {ok && <p className="adm-alert">Pengaturan tersimpan.</p>}
      <form action={simpanPengaturan} className="adm-form adm-card">
        <h2>Sekretariat</h2>
        <label>Alamat<textarea name="alamat" rows={2} defaultValue={p.alamat} /></label>
        <div className="adm-grid3">
          <label>Telepon<input name="telepon" defaultValue={p.telepon} /></label>
          <label>WhatsApp <small>(contoh 6281234567890)</small><input name="whatsapp" defaultValue={p.whatsapp} inputMode="numeric" /></label>
          <label>Email<input name="email" type="email" defaultValue={p.email} /></label>
        </div>
        <h2>Sosial media <small>(tautan lengkap, kosongkan bila tidak ada)</small></h2>
        <div className="adm-grid2">
          <label>Instagram<input name="instagram" type="url" defaultValue={p.instagram} placeholder="https://instagram.com/…" /></label>
          <label>YouTube<input name="youtube" type="url" defaultValue={p.youtube} placeholder="https://youtube.com/@…" /></label>
          <label>Facebook<input name="facebook" type="url" defaultValue={p.facebook} placeholder="https://facebook.com/…" /></label>
          <label>TikTok<input name="tiktok" type="url" defaultValue={p.tiktok} placeholder="https://tiktok.com/@…" /></label>
        </div>
        <h2>Video utama di beranda</h2>
        <div className="adm-grid2">
          <label>Tautan video YouTube<input name="video_url" type="url" defaultValue={p.video_url} placeholder="https://youtu.be/…" /></label>
          <label>Judul video<input name="video_judul" defaultValue={p.video_judul} /></label>
        </div>
        <div className="adm-actions"><button className="adm-btn">Simpan</button></div>
      </form>
    </>
  );
}
