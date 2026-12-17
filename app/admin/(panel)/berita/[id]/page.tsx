import { notFound } from "next/navigation";
import FormBerita, { type DataBerita } from "@/components/admin/FormBerita";
import { db, siapkanSkema } from "@/lib/db";

export default async function UbahBerita({ params, searchParams }: {
  params: Promise<{ id: string }>; searchParams: Promise<{ galat?: string }>;
}) {
  const id = Number((await params).id);
  const { galat } = await searchParams;
  const sql = db();
  if (!id || !sql) notFound();
  await siapkanSkema();
  const r = (await sql`select id, judul, ringkasan, coalesce(isi,'') as isi, kategori, penulis,
    to_char(tanggal,'YYYY-MM-DD') as tanggal, tema, coalesce(gambar_url,'') as gambar_url, terbit
    from berita where id = ${id}`) as DataBerita[];
  if (!r.length) notFound();
  return (
    <>
      <h1 className="adm-h1">Ubah berita</h1>
      <FormBerita b={r[0]} galat={galat} />
    </>
  );
}
