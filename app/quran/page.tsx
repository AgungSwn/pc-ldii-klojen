import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuranApp from "@/components/quran/QuranApp";
import "./quran.css";

export const metadata: Metadata = {
  title: "Baca Al-Qur'an — PC LDII Klojen Kota Malang",
  description: "Al-Qur'an digital: 114 surah, teks Arab, latin dan terjemahan Indonesia, tampilan per ayat atau mushaf, tandai akhir baca dan target baca.",
};

export default function QuranPage() {
  return (
    <>
      <Header />
      <QuranApp />
      <Footer />
    </>
  );
}
