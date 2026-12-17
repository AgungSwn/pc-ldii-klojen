import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "PC LDII Klojen Kota Malang",
  description:
    "Situs resmi Pimpinan Cabang Lembaga Dakwah Islam Indonesia (LDII) Kecamatan Klojen, Kota Malang. Berita, agenda, dan program kegiatan.",
};

export const viewport: Viewport = {
  themeColor: "#0b3d2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={roboto.variable}>
      <body>{children}</body>
    </html>
  );
}
