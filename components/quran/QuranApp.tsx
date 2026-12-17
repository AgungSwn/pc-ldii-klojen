"use client";
import { useEffect, useRef } from "react";
import { QURAN_MARKUP } from "./markup";
import { mulaiQuran } from "./app";

export default function QuranApp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return mulaiQuran(ref.current);
  }, []);
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Scheherazade+New:wght@400;500;700&display=swap"
      />
      <div className="qr" ref={ref} dangerouslySetInnerHTML={{ __html: QURAN_MARKUP }} suppressHydrationWarning />
    </>
  );
}
