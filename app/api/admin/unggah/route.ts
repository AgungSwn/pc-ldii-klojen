import { sudahLogin } from "@/lib/auth";
import { db, siapkanSkema } from "@/lib/db";

const TIPE = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAKS = 3 * 1024 * 1024; // 3 MB (gambar sudah diperkecil di peramban)

export async function POST(req: Request) {
  if (!(await sudahLogin())) return Response.json({ galat: "Silakan login ulang." }, { status: 401 });
  const sql = db();
  if (!sql) return Response.json({ galat: "DATABASE_URL belum diisi." }, { status: 500 });
  const f = await req.formData();
  const file = f.get("file");
  if (!(file instanceof File)) return Response.json({ galat: "Berkas tidak ada." }, { status: 400 });
  if (!TIPE.includes(file.type)) return Response.json({ galat: "Format harus JPG, PNG, WEBP atau GIF." }, { status: 400 });
  if (file.size > MAKS) return Response.json({ galat: "Ukuran gambar maksimal 3 MB." }, { status: 400 });
  await siapkanSkema();
  const data = Buffer.from(await file.arrayBuffer()).toString("base64");
  const r = (await sql`insert into gambar (tipe, data) values (${file.type}, ${data}) returning id`) as { id: number }[];
  return Response.json({ url: `/api/gambar/${r[0].id}` });
}
