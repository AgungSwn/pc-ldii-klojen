import FormBerita from "@/components/admin/FormBerita";

export default async function BeritaBaru({ searchParams }: { searchParams: Promise<{ galat?: string }> }) {
  const { galat } = await searchParams;
  const hariIni = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
  return (
    <>
      <h1 className="adm-h1">Tulis berita</h1>
      <FormBerita galat={galat} b={{
        judul: "", ringkasan: "", isi: "", kategori: "Kegiatan", penulis: "Admin",
        tanggal: hariIni, tema: Math.floor(Math.random() * 6), gambar_url: "", terbit: true,
      }} />
    </>
  );
}
