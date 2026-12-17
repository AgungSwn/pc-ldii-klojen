// @ts-nocheck
// Logika pembaca Al-Qur'an, disalin dari quran.aystalampa.my.id (menu Al-Qur'an).
// Data dari API aplikasi Qur'an (lihat rewrite /quran-api di next.config.ts).
// Tandai akhir baca & target baca disimpan di perangkat (localStorage).

export function mulaiQuran(root: HTMLElement): () => void {
  const ac = new AbortController();
  const sig = { signal: ac.signal };
  const API = '/quran-api';
  const $ = (s) => root.querySelector(s);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const store = {
    get(k, d) { try { const v = localStorage.getItem('qd_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('qd_' + k, JSON.stringify(v)); } catch (e) {} },
  };
  const TB = { 1: '0', 2: '.015em', 3: '.03em' };
  const AF = { amiri: "'Amiri Quran',Amiri,serif", sch: "'Scheherazade New',serif", lpmq: "'LPMQ Isep Misbah','Amiri Quran',serif" };
  // bawaan sama dengan aplikasi asli: LPMQ Kemenag tebal 32px, layar terang, tanpa latin & terjemahan
  const set = Object.assign({ fs: 32, lat: false, tr: false, theme: 'light', w: 2, f: 'lpmq', mode: 'ayat' }, store.get('set', {}));
  let list = [], cache = {}, cur = null, routeSeq = 0;
  const app = $('#app'), nav = $('#nav');

  function applySet() {
    root.style.setProperty('--fs', set.fs + 'px');
    root.style.setProperty('--tb', TB[set.w] || TB[2]);
    root.style.setProperty('--af', AF[set.f] || AF.amiri);
    root.querySelectorAll('#fts button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f == set.f));
    root.querySelectorAll('#tbs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.w == set.w));
    if (set.theme) root.dataset.theme = set.theme; else delete root.dataset.theme;
    root.querySelectorAll('.lat').forEach((e) => (e.hidden = !set.lat));
    root.querySelectorAll('.tr').forEach((e) => (e.hidden = !set.tr));
    store.set('set', set);
  }
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; root.append(d); setTimeout(() => d.remove(), 1800); }
  async function getJSON(u) { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return (await r.json()).data; }

  const namaSurat = (n) => (list.find((x) => x.nomor === n) || {}).namaLatin || 'Surah ' + n;
  let cum = null;
  function gIdx(s, a) { if (!list.length) return 0; if (!cum) { cum = [0]; list.forEach((x) => cum.push(cum[cum.length - 1] + x.jumlahAyat)); } return cum[s - 1] + a; }
  function posDari(i) { if (!list.length || !i) return null; let s = 1; while (s < 114 && gIdx(s + 1, 1) <= i) s++; return [s, i - gIdx(s, 0)]; }
  function berikut(s, a) { const j = (list.find((x) => x.nomor === s) || {}).jumlahAyat; if (j && a >= j) return s >= 114 ? [1, 1] : [s + 1, 1]; return [s, a + 1]; }
  const posLabel = (i) => { const p = posDari(i); return p ? `QS ${namaSurat(p[0])}: ${p[1]}` : ''; };
  function tandai(no, ayat) { store.set('last', { no, nama: namaSurat(no), ayat }); fabUpdate(); toast('Ditandai: ' + namaSurat(no) + ' ayat ' + ayat); }

  // ---------- Tombol "Lanjut dari ..." ----------
  let fabOff = false;
  function fabUpdate() {
    const l = store.get('last', null), f = $('#fab');
    const diQuran = /^#(\d.*)?$/.test(location.hash || '#');
    if (!l || fabOff || store.get('tgt', null) || !diQuran || !list.length) { f.hidden = true; return; }
    const [ns, na] = berikut(l.no, l.ayat);
    f.textContent = 'Lanjut dari ' + namaSurat(ns) + ' ayat ' + na; f.hidden = !f.textContent.trim();
    f.onclick = () => { fabOff = true; f.hidden = true; bukaTarget(l); };
  }

  // ---------- Daftar surah ----------
  function renderHome(q = '') {
    nav.hidden = true; $('#qHome').hidden = true; document.title = "Baca Al-Qur'an — PC LDII Klojen";
    const k = q.toLowerCase().replace(/[^a-z0-9]/g, '');
    const rows = list.filter((s) => !k || (s.namaLatin + s.arti + s.nomor).toLowerCase().replace(/[^a-z0-9]/g, '').includes(k));
    app.innerHTML = `<section class="hero"><h1>Al-Qur'an Digital</h1><p>PC LDII Klojen Kota Malang</p>
     <label class="search"><svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" placeholder="Cari surah, mis. Yasin, Al-Kahf, 36" value="${esc(q)}"></label></section>
     <div class="grid">${rows.map((s) => `<a class="card" href="#${s.nomor}"><span class="num">${s.nomor}</span><span><b>${esc(s.namaLatin)}</b><small>${esc(s.arti)} · ${s.jumlahAyat} ayat · ${esc(s.tempatTurun)}</small></span></a>`).join('') || '<div class="msg">Surah tidak ditemukan.</div>'}</div>`;
    const i = $('#q'); i.oninput = () => { const p = i.selectionStart; renderHome(i.value); const n = $('#q'); n.focus(); n.setSelectionRange(p, p); };
  }

  // ---------- Halaman surah ----------
  async function renderSurah(no, ayat, tenang) {
    const rid = routeSeq;
    nav.hidden = false; $('#qHome').hidden = false;
    if (!cache[no]) { app.innerHTML = '<div class="msg">Memuat surah…</div>'; cache[no] = await getJSON(API + '/surat/' + no); }
    if (rid !== routeSeq) return;
    const s = (cur = cache[no]); document.title = s.namaLatin + " — Baca Al-Qur'an";
    $('#sSurah').value = no;
    $('#sAyat').innerHTML = s.ayat.map((a) => `<option value="${a.nomorAyat}">Ayat ${a.nomorAyat}</option>`).join('');
    const pv = s.suratSebelumnya, nx = s.suratSelanjutnya;
    $('#bPrev').disabled = !pv; $('#tPrev').textContent = pv ? pv.namaLatin : '';
    $('#bNext').disabled = !nx; $('#tNext').textContent = nx ? nx.namaLatin : '';
    const bism = no != 1 && no != 9 ? '<div class="bism">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</div>' : '';
    const mk = (n) => `<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><use href="#orn"/><text x="50" y="50" text-anchor="middle" dominant-baseline="central">${arNum(n)}</text></svg>`;
    const mus = set.mode === 'mushaf';
    app.innerHTML = `<div class="kertas"><div class="shead"><div class="kep"><div class="an" lang="ar" dir="rtl">${esc(s.nama)}</div><h1>${esc(s.namaLatin)}</h1><p>${esc(s.arti)} · ${esc(s.tempatTurun)} · ${s.jumlahAyat} ayat</p></div>
    ${bism}</div>
    ${mus ? `<div class="mushaf">${s.ayat.map((a) => `<span class="ma" id="a${a.nomorAyat}">${esc(a.teksArab)} <button class="mk" data-a="${a.nomorAyat}" aria-label="Ayat ${a.nomorAyat}, ketuk untuk tandai akhir baca">${mk(a.nomorAyat)}</button></span>`).join(' ')}</div>
    <p class="note" style="text-align:center">Ketuk nomor ayat untuk menandai akhir baca.</p>` :
    s.ayat.map((a) => `<article class="ay" id="a${a.nomorAyat}">
      <div class="menu"><button class="dots" data-a="${a.nomorAyat}" aria-label="Menu ayat ${a.nomorAyat}"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg></button></div>
      <div><div class="arab">${esc(a.teksArab)} <svg class="mark" viewBox="0 0 100 100" role="img" aria-label="ayat ${a.nomorAyat}"><use href="#orn"/><text x="50" y="50" text-anchor="middle" dominant-baseline="central">${arNum(a.nomorAyat)}</text></svg></div>
      <p class="lat">${esc(a.teksLatin)}</p>
      <p class="tr"><sup>${a.nomorAyat}</sup> ${esc(a.teksIndonesia)}</p></div></article>`).join('')}
    </div>
    <div class="pager">${pv ? `<a class="btn" href="#${pv.nomor}">‹ ${esc(pv.namaLatin)}</a>` : '<span></span>'}${nx ? `<a class="btn" href="#${nx.nomor}">${esc(nx.namaLatin)} ›</a>` : ''}</div>`;
    applySet();
    root.querySelectorAll('#nav [data-mode]').forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.mode === (mus ? 'mushaf' : 'ayat'));
      b.onclick = () => {
        if (b.dataset.mode === set.mode) return; set.mode = b.dataset.mode; applySet();
        // pertahankan posisi: ayat pertama yang terlihat
        let vis = 0; for (const a of s.ayat) { const el = $('#a' + a.nomorAyat); if (el && el.getBoundingClientRect().bottom > 220) { vis = a.nomorAyat; break; } }
        renderSurah(no, scrollY > 200 ? vis : 0, true);
      };
    });
    tgAmati();
    if (ayat) { const el = $('#a' + ayat); if (el) { el.scrollIntoView(); if (!tenang) el.classList.add('hl'); $('#sAyat').value = ayat; setTimeout(() => el.classList.remove('hl'), 2500); } }
    else scrollTo(0, 0);
  }

  // ---------- Menu ayat: tandai akhir baca ----------
  function closePop() { root.querySelectorAll('.pop').forEach((p) => p.remove()); }
  app.addEventListener('click', (e) => {
    const d = e.target.closest('.dots,.mk');
    if (!d) return;
    e.stopPropagation();
    const open = d.classList.contains('dots') ? d.nextElementSibling : root.querySelector('.pop[data-for="' + d.dataset.a + '"]');
    closePop(); if (open) return;
    const n = +d.dataset.a, p = document.createElement('div'); p.className = 'pop';
    p.innerHTML = `<button data-act="last"><svg class="ic" viewBox="0 0 24 24" style="color:var(--pri)"><path d="M6 3h12v18l-6-4-6 4z"/></svg>Tandai akhir baca</button>`;
    p.onclick = (ev) => { const b = ev.target.closest('[data-act]'); if (!b) return; closePop(); if (b.dataset.act === 'last') tandai(cur.nomor, n); };
    if (d.classList.contains('mk')) {
      const r = d.getBoundingClientRect(); p.dataset.for = n; p.style.position = 'fixed';
      p.style.top = Math.min(innerHeight - 70, r.bottom + 6) + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - 220, r.left + r.width / 2 - 100)) + 'px';
      root.append(p);
    } else d.after(p);
  }, sig);
  document.addEventListener('click', closePop, sig);
  addEventListener('scroll', () => { const p = root.querySelector('.pop[data-for]'); if (p) p.remove(); }, { passive: true, signal: ac.signal });

  $('#sSurah').onchange = (e) => (location.hash = e.target.value);
  $('#sAyat').onchange = (e) => (location.hash = cur.nomor + '-' + e.target.value);
  $('#bPrev').onclick = () => cur.suratSebelumnya && (location.hash = cur.suratSebelumnya.nomor);
  $('#bNext').onclick = () => cur.suratSelanjutnya && (location.hash = cur.suratSelanjutnya.nomor);
  $('#qHome').onclick = (e) => { e.preventDefault(); history.pushState(null, '', location.pathname); route(); };

  // ---------- Pengaturan baca ----------
  const sh = $('#sheet');
  $('#bSet').onclick = () => { fsTampil(); $('#cLat').checked = set.lat; $('#cTr').checked = set.tr; $('#sTheme').value = set.theme; sh.hidden = false; };
  $('#bClose').onclick = () => (sh.hidden = true); sh.onclick = (e) => { if (e.target === sh) sh.hidden = true; };
  $('#fts').onclick = (e) => { const b = e.target.closest('button'); if (b) { set.f = b.dataset.f; applySet(); } };
  $('#tbs').onclick = (e) => { const b = e.target.closest('button'); if (b) { set.w = +b.dataset.w; applySet(); } };
  function fsTampil() { $('#fs').value = set.fs; $('#fsV').innerHTML = set.fs + '<small>px</small>'; $('#fsMin').disabled = set.fs <= 18; $('#fsPlus').disabled = set.fs >= 64; }
  function fsUbah(v) { set.fs = Math.max(18, Math.min(64, v)); fsTampil(); applySet(); }
  $('#fs').oninput = (e) => fsUbah(+e.target.value);
  $('#fsMin').onclick = () => fsUbah(set.fs - 2); $('#fsPlus').onclick = () => fsUbah(set.fs + 2);
  $('#cLat').onchange = (e) => { set.lat = e.target.checked; applySet(); };
  $('#cTr').onchange = (e) => { set.tr = e.target.checked; applySet(); };
  $('#sTheme').onchange = (e) => { set.theme = e.target.value; applySet(); };

  // ---------- Target baca ----------
  function bukaTarget(l) {
    const mulai = gIdx(l.no, l.ayat);
    { const [s, a] = berikut(l.no, l.ayat); $('#tgFrom').textContent = 'Mulai dari QS ' + namaSurat(s) + ' ayat ' + a + '.'; }
    if (!$('#tgSur').options.length) $('#tgSur').innerHTML = list.map((s) => `<option value="${s.nomor}">${s.nomor}. ${esc(s.namaLatin)}</option>`).join('');
    $('#tgSur').value = l.no; $('#tgAy').max = (list.find((s) => s.nomor === l.no) || {}).jumlahAyat || 286; $('#tgAy').value = Math.min(+$('#tgAy').max, l.ayat + 10);
    $('#tgErr').textContent = ''; $('#tgS').hidden = false;
    $('#tgSur').onchange = () => { const j = (list.find((s) => s.nomor === +$('#tgSur').value) || {}).jumlahAyat || 286; $('#tgAy').max = j; if (+$('#tgAy').value > j) $('#tgAy').value = j; };
    ['tgN', 'tgSur', 'tgAy'].forEach((id) => ($('#' + id).onfocus = () => { const r = $('#' + id).closest('.opt').querySelector('input[type=radio]'); r.checked = true; }));
    $('#tgX').onclick = () => { $('#tgS').hidden = true; const [s, a] = berikut(l.no, l.ayat); location.hash = s + '-' + a; };
    $('#tgGo').onclick = () => {
      const m = root.querySelector('input[name=tg]:checked').value; let akhir = 0;
      if (m === 'n') { const n = parseInt($('#tgN').value, 10); if (!(n >= 1)) { $('#tgErr').textContent = 'Isi jumlah ayat'; return; } akhir = Math.min(6236, mulai + n); }
      if (m === 's') { akhir = gIdx(+$('#tgSur').value, Math.max(1, parseInt($('#tgAy').value, 10) || 1)); if (akhir <= mulai) { $('#tgErr').textContent = 'Pilih ayat setelah posisi sekarang'; return; } }
      store.set('tgt', akhir ? { mulai, akhir, baca: mulai } : null); $('#tgS').hidden = true;
      const nx = posDari(Math.min(6236, mulai + 1)) || [l.no, l.ayat];
      if (location.hash === '#' + nx[0] + '-' + nx[1]) route(); else location.hash = nx[0] + '-' + nx[1];
    };
  }
  let tgObs = null;
  function tgChip() {
    const t = store.get('tgt', null), c = $('#tgC');
    if (!t || !/^#\d/.test(location.hash)) { c.hidden = true; return; }
    const tot = t.akhir - t.mulai, sdh = Math.max(0, t.baca - t.mulai);
    c.hidden = false; $('#tgCTx').textContent = `Target: ${sdh}/${tot} ayat`; $('#tgCBar').style.width = Math.round((sdh / tot) * 100) + '%';
  }
  function tgAmati() {
    if (tgObs) { tgObs.disconnect(); tgObs = null; }
    tgChip(); const t = store.get('tgt', null); app.style.paddingBottom = t ? '55vh' : ''; if (!t || !cur) return;
    tgObs = new IntersectionObserver((es) => {
      const t = store.get('tgt', null); if (!t) return;
      for (const e of es) {
        if (!e.isIntersecting) continue;
        const n = +e.target.id.slice(1), i = gIdx(cur.nomor, n);
        if (i > t.baca && i <= t.akhir) { t.baca = i; store.set('tgt', t); tgChip(); }
        if (i >= t.akhir) { tgSelesai(t); break; }
      }
    }, { rootMargin: '0px 0px -50% 0px', threshold: 0 });
    app.querySelectorAll('.ay[id],.ma[id]').forEach((el) => tgObs.observe(el));
  }
  function tgSelesai(t) {
    store.set('tgt', null); if (tgObs) { tgObs.disconnect(); tgObs = null; } $('#tgC').hidden = true; app.style.paddingBottom = '';
    const p = posDari(t.akhir);
    $('#tgDTx').textContent = `Anda sudah membaca ${t.akhir - t.mulai} ayat, sampai ${posLabel(t.akhir)}.`; $('#tgD').hidden = false;
    $('#tgDMark').onclick = () => { $('#tgD').hidden = true; if (p) tandai(p[0], p[1]); };
    $('#tgDX').onclick = () => ($('#tgD').hidden = true);
  }
  $('#tgCX').onclick = () => { store.set('tgt', null); app.style.paddingBottom = ''; if (tgObs) { tgObs.disconnect(); tgObs = null; } $('#tgC').hidden = true; toast('Target baca dibatalkan'); };

  // ---------- Layar penuh ----------
  const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  function fokus(on) {
    document.body.classList.toggle('fokus', on); $('#xFok').hidden = !on; ukurAtas();
    try {
      if (on && !fsOn()) { const el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) { const r = f.call(el); if (r && r.catch) r.catch(() => {}); } }
      if (!on && fsOn()) { const f = document.exitFullscreen || document.webkitExitFullscreen; if (f) f.call(document); }
    } catch (e) {}
  }
  $('#xFok').onclick = () => fokus(false); $('#bFok').onclick = () => fokus(true);
  const fsKeluar = () => { if (!fsOn() && document.body.classList.contains('fokus') && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) fokus(false); };
  document.addEventListener('fullscreenchange', fsKeluar, sig); document.addEventListener('webkitfullscreenchange', fsKeluar, sig);

  // posisi bingkai mushaf mengikuti bawah bilah navigasi
  function ukurAtas() {
    const b = $('#qbar');
    const h = document.body.classList.contains('fokus') ? 0 : Math.max(0, b.getBoundingClientRect().bottom);
    root.style.setProperty('--hdr', h + 'px');
  }
  addEventListener('scroll', ukurAtas, { passive: true, signal: ac.signal });
  addEventListener('resize', ukurAtas, sig);

  // ---------- Rute: #36 atau #36-5 ----------
  async function route() {
    routeSeq++;
    closePop();
    const hs = location.hash.slice(1), m = hs.match(/^(\d{1,3})(?:-(\d{1,3}))?$/);
    const diSurah = !!(m && +m[1] >= 1 && +m[1] <= 114);
    if (!diSurah && document.body.classList.contains('fokus')) fokus(false);
    $('#bingkai').hidden = !diSurah; document.body.classList.toggle('baca', diSurah);
    fabUpdate(); tgChip(); ukurAtas();
    try {
      if (diSurah) await renderSurah(+m[1], m[2] ? +m[2] : 0);
      else {
        if (!list.length) { app.innerHTML = '<div class="msg">Gagal memuat daftar surah. Periksa koneksi internet lalu muat ulang.</div>'; return; }
        renderHome(); scrollTo(0, 0);
      }
    } catch (e) {
      app.innerHTML = '<div class="msg">' + esc(e.message && !/^\d+$/.test(e.message) ? e.message : 'Gagal memuat data. Periksa koneksi internet lalu muat ulang.') + '</div>';
    }
    ukurAtas();
  }
  addEventListener('hashchange', route, sig);

  (async () => {
    applySet();
    try { list = await getJSON(API + '/surat'); } catch (e) {}
    if (ac.signal.aborted) return;
    $('#sSurah').innerHTML = list.map((s) => `<option value="${s.nomor}">${s.nomor}. ${esc(s.namaLatin)}</option>`).join('');
    route();
  })();

  return () => {
    ac.abort();
    if (tgObs) tgObs.disconnect();
    document.body.classList.remove('fokus', 'baca');
  };
}
