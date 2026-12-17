-- Skema database (Neon). Tabel juga dibuat otomatis oleh aplikasi (lib/db.ts).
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
  gambar_url text,
  terbit boolean not null default true,
  dibuat timestamptz not null default now()
);

create table if not exists agenda (
  id serial primary key,
  tanggal date not null,
  judul text not null,
  tempat text not null default '',
  jam text not null default ''
);

create table if not exists gambar (
  id serial primary key,
  tipe text not null,
  data text not null, -- base64
  dibuat timestamptz not null default now()
);

create table if not exists galeri (
  id serial primary key,
  judul text not null default '',
  gambar_url text not null,
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);

create table if not exists pengaturan (
  kunci text primary key,
  nilai text not null default ''
);
