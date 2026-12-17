-- Skema awal untuk Neon (jalankan sekali di SQL Editor Neon)
create table if not exists berita (
  id serial primary key,
  slug text unique not null,
  judul text not null,
  ringkasan text not null,
  isi text,
  kategori text not null default 'Kegiatan',
  tanggal date not null default current_date,
  penulis text not null default 'Admin',
  tema int not null default 0,
  gambar_url text
);
