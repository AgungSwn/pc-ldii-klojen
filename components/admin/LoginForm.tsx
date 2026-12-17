"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [st, aksi, proses] = useActionState(login, null);
  return (
    <form action={aksi} className="adm-form">
      <label>Nama pengguna<input name="username" autoComplete="username" required autoFocus defaultValue={st?.user} key={st ? "u" + Math.random() : "u"} /></label>
      <label>Kata sandi<input name="password" type="password" autoComplete="current-password" required /></label>
      {st?.galat && <p className="adm-alert adm-alert--err">{st.galat}</p>}
      <button className="adm-btn" disabled={proses}>{proses ? "Memeriksa…" : "Masuk"}</button>
    </form>
  );
}
