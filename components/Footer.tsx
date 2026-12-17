import { SITE } from "@/lib/data";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer" id="kontak">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__about">{SITE.kepanjangan}, Kota Malang. Bersama membangun umat yang profesional religius untuk Indonesia.</p>
          <div className="footer__sosmed">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="YouTube">YT</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="TikTok">TT</a>
          </div>
        </div>
        <div>
          <h4>Organisasi</h4>
          <a href="/#tentang">Tentang Kami</a>
          <a href="#">Susunan Pengurus</a>
          <a href="/#program">8 Pokok Pikiran</a>
          <a href="#">PAC &amp; Majelis Taklim</a>
        </div>
        <div>
          <h4>Layanan</h4>
          <a href="/#jadwal">Jadwal Salat</a>
          <a href="#">Hitung Zakat</a>
          <a href="#">Kirim Berita</a>
          <a href="#">Kebijakan Privasi</a>
        </div>
        <div>
          <h4>Sekretariat</h4>
          <p>{SITE.alamat}</p>
          <p>Telp. {SITE.telepon}</p>
          <p>{SITE.email}</p>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">© {new Date().getFullYear()} PC LDII Kecamatan Klojen Kota Malang. Hak cipta dilindungi.</div>
      </div>
    </footer>
  );
}
