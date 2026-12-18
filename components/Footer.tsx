import { getPengaturan } from "@/lib/db";
import { SITE } from "@/lib/data";
import Logo from "./Logo";

export default async function Footer() {
  const p = await getPengaturan();
  const sosmed = [
    { l: "IG", n: "Instagram", u: p.instagram },
    { l: "YT", n: "YouTube", u: p.youtube },
    { l: "FB", n: "Facebook", u: p.facebook },
    { l: "TT", n: "TikTok", u: p.tiktok },
    { l: "WA", n: "WhatsApp", u: p.whatsapp ? `https://wa.me/${p.whatsapp.replace(/\D/g, "")}` : "" },
  ].filter((s) => s.u);
  return (
    <footer className="footer" id="kontak">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__about">{SITE.kepanjangan}, Kota Malang. Bersama membangun umat yang profesional religius untuk Indonesia.</p>
          {sosmed.length > 0 && (
            <div className="footer__sosmed">
              {sosmed.map((s) => (
                <a key={s.l} href={s.u} target="_blank" rel="noopener" aria-label={s.n}>{s.l}</a>
              ))}
            </div>
          )}
        </div>
        <div>
          <h4>Organisasi</h4>
          <a href="/#tentang">Tentang Kami</a>
          <a href="/pengurus">Susunan Pengurus</a>
          <a href="/#program">8 Pokok Pikiran</a>
          <a href="#">PAC &amp; Majelis Taklim</a>
        </div>
        <div>
          <h4>Layanan</h4>
          <a href="/#jadwal">Jadwal Salat</a>
          <a href="/berita">Berita</a>
          <a href="/quran">Al-Qur'an</a>
          <a href="#">Kebijakan Privasi</a>
        </div>
        <div>
          <h4>Sekretariat</h4>
          {p.alamat && <p>{p.alamat}</p>}
          {p.telepon && <p>Telp. {p.telepon}</p>}
          {p.whatsapp && <p>WA. <a href={`https://wa.me/${p.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener">{p.whatsapp}</a></p>}
          {p.email && <p><a href={`mailto:${p.email}`}>{p.email}</a></p>}
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">© {new Date().getFullYear()} PC LDII Kecamatan Klojen Kota Malang. Hak cipta dilindungi.</div>
      </div>
    </footer>
  );
}
