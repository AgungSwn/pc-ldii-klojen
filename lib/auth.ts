import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "pck_admin";
const UMUR = 60 * 60 * 24 * 7; // 7 hari

/** Login admin aktif bila ADMIN_USERNAME dan ADMIN_PASSWORD sudah diisi di Vercel. */
export function adminTerpasang() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD);
}

function kunci() {
  // ADMIN_SECRET opsional; tanpa itu, kunci diturunkan dari kata sandi
  // sehingga mengganti kata sandi otomatis mengeluarkan semua sesi lama.
  return process.env.ADMIN_SECRET ||
    createHash("sha256").update(`pck|${process.env.ADMIN_USERNAME}|${process.env.ADMIN_PASSWORD}|${process.env.DATABASE_URL ?? ""}`).digest("hex");
}

function tanda(isi: string) {
  return createHmac("sha256", kunci()).update(isi).digest("base64url");
}

function sama(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function cekKredensial(user: string, pass: string) {
  if (!adminTerpasang()) return false;
  const okU = sama(user.trim(), process.env.ADMIN_USERNAME!);
  const okP = sama(pass, process.env.ADMIN_PASSWORD!);
  return okU && okP;
}

export async function buatSesi() {
  const exp = Math.floor(Date.now() / 1000) + UMUR;
  const isi = `admin.${exp}`;
  (await cookies()).set(COOKIE, `${isi}.${tanda(isi)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: UMUR,
  });
}

export async function hapusSesi() {
  (await cookies()).delete(COOKIE);
}

export async function sudahLogin() {
  if (!adminTerpasang()) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const i = v.lastIndexOf(".");
  if (i < 0) return false;
  const isi = v.slice(0, i);
  const sig = v.slice(i + 1);
  const exp = Number(isi.split(".")[1]);
  if (!exp || exp < Date.now() / 1000) return false;
  return sama(sig, tanda(isi));
}

/** Panggil di setiap halaman & aksi admin. */
export async function wajibAdmin() {
  if (!(await sudahLogin())) redirect("/admin/login");
}
