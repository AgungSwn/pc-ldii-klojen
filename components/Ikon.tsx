const P: Record<string, React.ReactNode> = {
  kebangsaan: <><path d="M6 21V4" /><path d="M6 4h11l-2 4 2 4H6" /></>,
  dakwah: <><path d="M4 19V8l8-4 8 4v11" /><path d="M9 19v-5a3 3 0 0 1 6 0v5" /><path d="M2 19h20" /></>,
  pendidikan: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></>,
  ekonomi: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 13h18" /></>,
  kesehatan: <><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-3 5 5 0 0 1 8 3c0 6-8 11-8 11z" /><path d="M9 11h6M12 8v6" /></>,
  lingkungan: <><path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16z" /><path d="M5 21l8-8" /></>,
  teknologi: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  energi: <><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></>,
};
export default function Ikon({ nama }: { nama: string }) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {P[nama]}
    </svg>
  );
}
