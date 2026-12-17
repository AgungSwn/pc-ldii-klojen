"use client";

export default function TombolHapus({ aksi, id, pesan = "Hapus data ini?" }: {
  aksi: (f: FormData) => Promise<void>; id: number; pesan?: string;
}) {
  return (
    <form action={aksi} onSubmit={(e) => { if (!confirm(pesan)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="adm-btn adm-btn--danger adm-btn--sm">Hapus</button>
    </form>
  );
}
