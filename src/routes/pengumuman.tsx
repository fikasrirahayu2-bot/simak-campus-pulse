import { createFileRoute } from "@tanstack/react-router";

import { LabelWarna } from "@/components/label-warna";
import { PageHeader } from "@/components/page-header";
import { cariMataKuliah, pengumuman } from "@/data/simak";
import { buatMeta } from "@/lib/seo";
import { formatTanggal } from "@/lib/tanggal";

export const Route = createFileRoute("/pengumuman")({
  head: () => ({
    meta: buatMeta(
      "Pengumuman Dosen",
      "Pengumuman terbaru dari dosen pengampu setiap mata kuliah.",
    ),
  }),
  component: HalamanPengumuman,
});

function inisial(nama: string) {
  return nama
    .replace(/^(Prof\.|Dr\.)\s*/g, "")
    .replace(/^(Dr\.)\s*/g, "")
    .split(/[\s,]+/)
    .slice(0, 2)
    .map((k) => k.charAt(0))
    .join("")
    .toUpperCase();
}

function HalamanPengumuman() {
  const jumlahPenting = pengumuman.filter((p) => p.penting).length;

  return (
    <div>
      <PageHeader
        judul="Pengumuman Dosen"
        deskripsi={`${pengumuman.length} pengumuman, ${jumlahPenting} di antaranya penting`}
      />
      <ul className="space-y-4">
        {pengumuman.map((p) => {
          const mk = cariMataKuliah(p.kodeMk);
          return (
            <li key={p.id}>
              <article className="rounded-xl border bg-card p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-sky-strong">
                    {inisial(mk?.dosen ?? "")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{mk?.dosen}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {mk?.nama} · {formatTanggal(p.tanggal)}
                    </p>
                  </div>
                  {p.penting ? <LabelWarna warna="merah">Penting</LabelWarna> : null}
                </div>
                <h2 className="mt-4 text-lg font-bold leading-snug">{p.judul}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p.isi}
                </p>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
