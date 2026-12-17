import Logo from "@/components/Logo";
import AdminNav from "@/components/admin/AdminNav";
import { wajibAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { logout } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await wajibAdmin();
  return (
    <div className="adm-shell">
      <header className="adm-top">
        <div className="adm-top__in">
          <Logo light />
          <span className="adm-tag">Admin</span>
          <AdminNav />
          <div className="adm-top__right">
            <a href="/" target="_blank" className="adm-link adm-link--light">Lihat situs ↗</a>
            <form action={logout}><button className="adm-btn adm-btn--gold adm-btn--sm">Keluar</button></form>
          </div>
        </div>
      </header>
      <main className="adm-main">
        {!db() && (
          <p className="adm-alert adm-alert--err">
            <code>DATABASE_URL</code> belum diisi, jadi perubahan belum bisa disimpan.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
