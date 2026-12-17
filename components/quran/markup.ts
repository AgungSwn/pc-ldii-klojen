// Kerangka HTML pembaca Al-Qur'an (disalin dari quran.aystalampa.my.id, menu Al-Qur'an)
const ORN_STAR = `<svg viewBox="0 0 24 24"><polygon points="12.0,2.0 14.4,6.3 19.1,4.9 17.7,9.6 22.0,12.0 17.7,14.4 19.1,19.1 14.4,17.7 12.0,22.0 9.6,17.7 4.9,19.1 6.3,14.4 2.0,12.0 6.3,9.6 4.9,4.9 9.6,6.3" fill="currentColor"/><circle cx="12" cy="12" r="2.6" style="fill:var(--kt)"/></svg>`;

const IC_SET = `<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`;

const BISM = "بِسْمِ اللّٰهِ";

export const QURAN_MARKUP = `
<div class="qbar" id="qbar">
 <div class="qbar__in">
  <a class="lnk qtitle" href="#" id="qHome"><svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg><span>Daftar Surah</span></a>
  <span class="qsp"></span>
  <div class="qnav" id="nav" hidden>
   <button class="lnk" id="bPrev"><svg class="ic" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg><span id="tPrev"></span></button>
   <select id="sSurah" aria-label="Pilih surah"></select>
   <select id="sAyat" aria-label="Pilih ayat"></select>
   <button class="lnk" id="bNext"><span id="tNext"></span><svg class="ic" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button>
   <div class="nact"><div class="seg nseg" role="group" aria-label="Tampilan baca"><button type="button" data-mode="ayat" aria-pressed="true">Per ayat</button><button type="button" data-mode="mushaf" aria-pressed="false">Mushaf</button></div>
   <button type="button" class="bfok" id="bFok" title="Layar penuh" aria-label="Layar penuh"><svg class="ic" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
  </div>
  <button class="btn" id="bSet" aria-label="Pengaturan">${IC_SET}<span class="bSetTx">Pengaturan</span></button>
 </div>
</div>
<main id="app"><div class="msg">Memuat…</div></main>

<button class="fab" id="fab" hidden></button>
<div class="sheet" id="sheet" hidden><div>
 <h2>Pengaturan baca</h2>
 <div class="fsz"><div class="fszh"><span>Ukuran huruf Arab</span><output id="fsV"></output></div>
  <div class="fszc"><button type="button" class="fsb" id="fsMin" aria-label="Perkecil huruf"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <input type="range" id="fs" min="18" max="64" step="2" aria-label="Ukuran huruf Arab">
  <button type="button" class="fsb" id="fsPlus" aria-label="Perbesar huruf"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
  <div class="fszl"><span>18 · kecil</span><span>besar · 64</span></div></div>
 <div style="padding-top:10px">Jenis huruf Arab</div>
 <div class="fts" id="fts">
  <button data-f="amiri"><b style="font-family:'Amiri Quran',Amiri,serif">${BISM}</b><small>Amiri</small></button>
  <button data-f="sch"><b style="font-family:'Scheherazade New',serif">${BISM}</b><small>Scheherazade</small></button>
  <button data-f="lpmq"><b style="font-family:'LPMQ Isep Misbah',serif">${BISM}</b><small>LPMQ Kemenag</small></button>
 </div>
 <div style="padding-top:10px">Ketebalan huruf Arab</div>
 <div class="tbs" id="tbs">
  <button data-w="1" style="--s:0"><b>${BISM}</b><small>Normal</small></button>
  <button data-w="2" style="--s:.015em"><b>${BISM}</b><small>Tebal</small></button>
  <button data-w="3" style="--s:.03em"><b>${BISM}</b><small>Sangat tebal</small></button>
 </div>
 <label class="row">Tampilkan latin <input type="checkbox" id="cLat"></label>
 <label class="row">Tampilkan terjemahan <input type="checkbox" id="cTr"></label>
 <label class="row">Tema
  <select id="sTheme" style="min-height:40px;border-radius:10px;border:1px solid var(--line);background:var(--bg);padding:0 10px"><option value="">Ikuti perangkat</option><option value="light">Terang</option><option value="dark">Gelap</option></select></label>
 <div style="text-align:right;margin-top:14px"><button class="btn" id="bClose">Selesai</button></div>
</div></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="orn" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" style="fill:var(--kt)"/><circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="50" cy="50" r="44" fill="none" style="stroke:var(--kt)" stroke-width="2" stroke-dasharray="3 4"/><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol></svg>
<div class="sheet" id="tgS" hidden><div>
 <h2>Target baca</h2>
 <p class="note" id="tgFrom" style="margin:0 0 6px"></p>
 <label class="opt"><input type="radio" name="tg" value="n" checked><b>Jumlah ayat</b>
  <span class="sub"><input class="in" id="tgN" type="number" min="1" max="6236" value="10" inputmode="numeric" style="max-width:110px"> ayat</span></label>
 <label class="opt"><input type="radio" name="tg" value="s"><b>Sampai dengan…</b>
  <span class="sub"><select class="in" id="tgSur" style="max-width:200px"></select> ayat <input class="in" id="tgAy" type="number" min="1" value="1" inputmode="numeric" style="max-width:90px"></span></label>
 <label class="opt"><input type="radio" name="tg" value="b"><b>Bebas</b><span class="sub note">Tanpa target, langsung baca.</span></label>
 <p class="err" id="tgErr"></p>
 <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:6px"><button class="btn" id="tgX">Batal</button><button class="pbtn" id="tgGo">Mulai baca</button></div>
</div></div>
<div class="sheet" id="tgD" hidden><div class="done">
 <div class="big" style="color:var(--pri)">Alhamdulillah</div>
 <h2 style="margin:8px 0">Target baca tercapai</h2>
 <p id="tgDTx" style="margin:0 0 16px"></p>
 <div style="display:grid;gap:10px"><button class="pbtn" id="tgDMark">Tandai akhir baca di sini</button><button class="btn" id="tgDX" style="justify-content:center">Tutup</button></div>
</div></div>
<div class="tgc" id="tgC" hidden><span id="tgCTx"></span><div class="bar"><i id="tgCBar" style="width:0"></i></div><button id="tgCX">Batal</button></div>
<button class="xfok" id="xFok" hidden><svg class="ic" viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>Keluar layar penuh</button>
<div id="bingkai" hidden aria-hidden="true"><i class="sd a">${ORN_STAR}</i><i class="sd b">${ORN_STAR}</i><i class="sd c">${ORN_STAR}</i><i class="sd d">${ORN_STAR}</i></div>
`;
