export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import LoginForm from "@/components/admin/LoginForm";
import { adminTerpasang, sudahLogin } from "@/lib/auth";

export default async function LoginPage() {
  if (await sudahLogin()) redirect("/admin");
  return (
    <main className="adm-login">
      <div className="adm-login__box">
        <div className="adm-login__logo"><Logo /></div>
        <h1>Panel Admin</h1>
        <p className="adm-muted">Kelola berita, agenda, galeri dan kontak situs.</p>
        {adminTerpasang() ? (
          <LoginForm />
        ) : (
          <div className="adm-alert adm-alert--err">
            Login admin belum aktif. Tambahkan <code>ADMIN_USERNAME</code> dan <code>ADMIN_PASSWORD</code> di
            Environment Variables Vercel, lalu Redeploy.
          </div>
        )}
        <a href="/" className="adm-link">← Kembali ke situs</a>
      </div>
    </main>
  );
}
