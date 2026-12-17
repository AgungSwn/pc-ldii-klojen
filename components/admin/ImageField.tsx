"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

/** Perkecil gambar di peramban (maks 1600px, JPEG) sebelum diunggah. */
async function perkecil(file: File): Promise<Blob> {
  if (file.type === "image/gif") return file;
  const bmp = await createImageBitmap(file);
  const maks = 1600;
  const skala = Math.min(1, maks / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * skala);
  c.height = Math.round(bmp.height * skala);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, gagal) => c.toBlob((b) => (b ? ok(b) : gagal(new Error("Gagal memproses gambar"))), "image/jpeg", 0.82));
}

export default function ImageField({ name = "gambar_url", awal = "", wajib = false }: {
  name?: string; awal?: string; wajib?: boolean;
}) {
  const [url, setUrl] = useState(awal);
  const [status, setStatus] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function pilih(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setStatus("Mengunggah…");
    try {
      const blob = await perkecil(f);
      const fd = new FormData();
      fd.append("file", new File([blob], "gambar", { type: blob.type || f.type }));
      const r = await fetch("/api/admin/unggah", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.galat || "Gagal mengunggah");
      setUrl(j.url);
      setStatus("");
    } catch (err) {
      setStatus((err as Error).message);
    } finally {
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="adm-img">
      {url ? <img src={url} alt="" className="adm-img__prev" /> : <div className="adm-img__kosong">Belum ada gambar</div>}
      <div className="adm-img__ctrl">
        <label className="adm-btn adm-btn--ghost adm-btn--sm">
          {url ? "Ganti gambar" : "Pilih gambar"}
          <input ref={input} type="file" accept="image/*" onChange={pilih} hidden />
        </label>
        {url && <button type="button" className="adm-btn adm-btn--ghost adm-btn--sm" onClick={() => setUrl("")}>Hapus gambar</button>}
        {status && <span className="adm-muted">{status}</span>}
      </div>
      <input name={name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="…atau tempel tautan gambar (https://…)" required={wajib} />
    </div>
  );
}
