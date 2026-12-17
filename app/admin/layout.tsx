import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin — PC LDII Klojen",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="adm">{children}</div>;
}
