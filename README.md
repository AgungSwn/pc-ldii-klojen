# PC LDII Klojen Kota Malang

Situs Pimpinan Cabang LDII Kecamatan Klojen, Kota Malang.
Next.js (App Router) + Neon Postgres, deploy di Vercel region **sin1 (Singapore)**.

## Jalankan lokal
```bash
npm install
npm run dev   # http://localhost:3000
```
Tanpa `DATABASE_URL`, beranda memakai data contoh di `lib/data.ts`.

## Neon (database)
1. Buat project Neon, region **AWS Asia Pacific (Singapore) / aws-ap-southeast-1**.
2. Jalankan `db/schema.sql` di SQL Editor Neon.
3. Salin connection string ke `DATABASE_URL` (lihat `.env.example`).

## Vercel
1. Push folder ini ke repo GitHub, lalu Import Project di Vercel.
2. Tambahkan env `DATABASE_URL` (atau pakai integrasi Neon di Vercel Marketplace).
3. Region fungsi sudah dikunci ke `sin1` lewat `vercel.json`.

## Struktur
- `app/page.tsx` beranda, `app/globals.css` gaya (hijau tua + emas, Roboto)
- `components/` Header (menu + drawer HP), HeroSlider, JadwalSalat, Footer
- `lib/data.ts` isi contoh (menu, berita, agenda, program), `lib/db.ts` koneksi Neon
- Logo resmi di `public/logo.png` (juga favicon `app/icon.png`).
