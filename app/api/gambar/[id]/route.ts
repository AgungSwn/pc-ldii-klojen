import { db, siapkanSkema } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const sql = db();
  if (!id || !sql) return new Response("Tidak ditemukan", { status: 404 });
  await siapkanSkema();
  const r = (await sql`select tipe, data from gambar where id = ${id}`) as { tipe: string; data: string }[];
  if (!r.length) return new Response("Tidak ditemukan", { status: 404 });
  return new Response(Buffer.from(r[0].data, "base64"), {
    headers: {
      "Content-Type": r[0].tipe,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
