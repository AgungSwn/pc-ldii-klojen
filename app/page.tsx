import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import JadwalSalat from "@/components/JadwalSalat";
import Footer from "@/components/Footer";
import Ikon from "@/components/Ikon";
import { getBerita } from "@/lib/db";
import { AGENDA, PROGRAM, STATISTIK, TERPOPULER } from "@/lib/data";

export const revalidate = 300;

export default async function Beranda() {
  const berita = await getBerita();
  const utama = berita.slice(0, 4);
  const lainnya = berita.slice(1, 6);

  return (
    <>
      <Header />

      <div className="ticker">
        <div className="container ticker__inner">
          <span className="ticker__label">Terkini</span>
          <div className="ticker__track">
            <div className="ticker__move">
              {[...berita, ...berita].map((b, k) => (
                <a key={k} href={`#${b.slug}`}>{b.judul}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main>
        <section className="container hero">
          <HeroSlider items={utama} />
          <div className="hero__side">
            {berita.slice(4, 7).map((b) => (
              <a key={b.slug} href={`#${b.slug}`} className={`mini cover-${b.tema % 6}`}>
                <div className="slide__pattern" />
                <div className="mini__body">
                  <span className="badge">{b.kategori}</span>
                  <h3>{b.judul}</h3>
                  <span className="meta meta--light">{b.tanggal}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="container quick">
          {[
            { t: "Tentang Kami", s: "Profil PC LDII Klojen", h: "#tentang", i: "dakwah" },
            { t: "Jadwal Salat", s: "Wilayah Kota Malang", h: "#jadwal", i: "kebangsaan" },
            { t: "Hitung Zakat", s: "Kalkulator zakat", h: "#", i: "ekonomi" },
            { t: "Kirim Berita", s: "Liputan kegiatan PAC", h: "#", i: "teknologi" },
          ].map((q) => (
            <a key={q.t} href={q.h} className="quick__item">
              <span className="quick__icon"><Ikon nama={q.i} /></span>
              <span><strong>{q.t}</strong><small>{q.s}</small></span>
            </a>
          ))}
        </section>

        <section className="container main-grid" id="berita">
          <div>
            <div className="sec-head">
              <h2>Berita &amp; Kegiatan</h2>
              <a href="#">Lihat semua →</a>
            </div>
            <div className="news-grid">
              {lainnya.map((b, k) => (
                <article key={b.slug} id={b.slug} className={`news ${k === 0 ? "news--wide" : ""}`}>
                  <a href={`#${b.slug}`} className={`news__img cover-${b.tema % 6}`}>
                    <div className="slide__pattern" />
                    <span className="badge">{b.kategori}</span>
                  </a>
                  <div className="news__body">
                    <h3><a href={`#${b.slug}`}>{b.judul}</a></h3>
                    <p>{b.ringkasan}</p>
                    <span className="meta">{b.tanggal} · {b.penulis}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="sidebar">
            <JadwalSalat />
            <div className="card">
              <h3 className="card__title">Terpopuler</h3>
              <ol className="popular">
                {TERPOPULER.map((t, k) => (
                  <li key={t}><span>{String(k + 1).padStart(2, "0")}</span><a href="#">{t}</a></li>
                ))}
              </ol>
            </div>
            <div className="card cta">
              <h3>Punya liputan kegiatan?</h3>
              <p>Kirimkan berita kegiatan PAC atau majelis taklim Anda untuk ditayangkan.</p>
              <a href="#" className="btn btn--gold">Kirim Berita</a>
            </div>
          </aside>
        </section>

        <section className="band" id="tentang">
          <div className="container band__inner">
            <div>
              <span className="eyebrow">Tentang Kami</span>
              <h2>Membangun Generasi Profesional Religius di Jantung Kota Malang</h2>
              <p>
                PC LDII Kecamatan Klojen adalah pimpinan cabang Lembaga Dakwah Islam Indonesia yang menaungi
                Pimpinan Anak Cabang (PAC) di wilayah Klojen. Kami berkhidmat melalui dakwah, pendidikan karakter,
                dan kegiatan sosial kemasyarakatan untuk kemaslahatan umat dan bangsa.
              </p>
              <a href="#" className="btn btn--gold">Selengkapnya</a>
            </div>
            <div className="stats">
              {STATISTIK.map((s) => (
                <div key={s.label}><strong>{s.angka}</strong><span>{s.label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="container" id="program">
          <div className="sec-head sec-head--center">
            <span className="eyebrow">Program Kerja</span>
            <h2>8 Pokok Pikiran LDII</h2>
            <p>Kontribusi LDII untuk bangsa, diterjemahkan dalam program nyata di tingkat cabang.</p>
          </div>
          <div className="program">
            {PROGRAM.map((p) => (
              <div key={p.judul} className="program__item">
                <span className="program__icon"><Ikon nama={p.ikon} /></span>
                <h3>{p.judul}</h3>
                <p>{p.isi}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container agenda-wrap" id="agenda">
          <div>
            <div className="sec-head">
              <h2>Agenda Terdekat</h2>
              <a href="#">Kalender →</a>
            </div>
            <div className="agenda">
              {AGENDA.map((a) => (
                <div key={a.judul} className="agenda__item">
                  <div className="agenda__date"><strong>{a.tgl}</strong><span>{a.bln}</span></div>
                  <div>
                    <h3>{a.judul}</h3>
                    <span className="meta">{a.tempat} · {a.jam}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div id="galeri">
            <div className="sec-head">
              <h2>Video &amp; Galeri</h2>
              <a href="#">YouTube →</a>
            </div>
            <div className="video cover-0">
              <div className="slide__pattern" />
              <button className="video__play" aria-label="Putar video">▶</button>
              <div className="video__cap">Dokumentasi Pengajian Akbar PC LDII Klojen 2026</div>
            </div>
            <div className="gallery">
              {[1, 2, 3].map((k) => (
                <div key={k} className={`gallery__item cover-${k + 1}`}><div className="slide__pattern" /></div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
