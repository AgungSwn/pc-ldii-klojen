/* eslint-disable @next/next/no-img-element */
import { SITE } from "@/lib/data";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label={SITE.judul}>
      <img className="logo__img" src="/logo.png" alt="Logo LDII" width={64} height={64} />
      <span className="logo__text">
        <strong>PC LDII Klojen</strong>
        <small>Kota Malang</small>
      </span>
    </a>
  );
}
