import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";

import { LabelWarna, type Warna } from "@/components/label-warna";
import { PageHeader } from "@/components/page-header";
import {
  cariMataKuliah,
  HARI_INI,
  perubahanJadwal,
  type JenisPerubahan,
  type PerubahanJadwal,
} from "@/data/simak";
import { buatMeta } from "@/lib/seo";
import { formatTanggal } from "@/lib/tanggal";

export const Route = createFileRoute("/perubahan-jadwal")({
  head: () => ({
    meta: buatMeta(
      "Perubahan Jadwal",
      "Informasi pindah ruang, kuliah daring, kuliah pengganti, dan pembatalan perkuliahan.",
    ),
  }),
  component: HalamanPerubahan,
});

const WARNA_JENIS: Record<JenisPerubahan, Warna> = {
  "Pindah ruang": "biru",
  "Kuliah daring": "hijau",
  "Ganti jadwal": "kuning",
  Dibatalkan: "merah",
};

function HalamanPerubahan() {
  const akanDatang = perubahanJadwal
    .filter((p) => p.tanggal >= HARI_INI)
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal));
  const riwayat = perubahanJadwal.filter((p) => p.tanggal < HARI_INI);

  return (
    <div>
      <PageHeader
        judul="Perubahan Jadwal"
        deskripsi={`${akanDatang.length} perubahan berlaku minggu ini`}
      />
      <Bagian judul="Berlaku minggu ini" daftar={akanDatang} />
      {riwayat.length > 0 ? (
        <div className="mt-8">
          <Bagian judul="Riwayat" daftar={riwayat} redup />
        </div>
      ) : null}
    </div>
  );
}

function Bagian({
  judul,
  daftar,
  redup = false,
}: {
  judul: string;
  daftar: PerubahanJadwal[];
  redup?: boolean;
}) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
        {judul}
      </h2>
      <ul className={redup ? "space-y-4 opacity-70" : "space-y-4"}>
        {daftar.map((p) => {
          const mk = cariMataKuliah(p.kodeMk);
          return (
            <li key={p.id} className="rounded-xl border bg-card p-5 shadow-soft sm:p-6">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sky-strong">
                    {formatTanggal(p.tanggal, { hari: true })}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug">{mk?.nama}</h3>
                  <p className="text-sm text-muted-foreground">{mk?.dosen}</p>
                </div>
                <LabelWarna warna={WARNA_JENIS[p.jenis]}>{p.jenis}</LabelWarna>
              </div>

              <div className="mt-4 grid items-center gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-4">
                <div className="rounded-lg bg-muted p-3">
                  <p className="text-xs font-medium text-muted-foreground">Semula</p>
                  <p className="mt-0.5 text-sm font-medium text-muted-foreground line-through">
                    {p.semula}
                  </p>
                </div>
                <ArrowDown className="mx-auto size-4 text-muted-foreground md:hidden" />
                <ArrowRight className="hidden size-4 text-muted-foreground md:block" />
                <div className="rounded-lg bg-secondary p-3">
                  <p className="text-xs font-medium text-sky-strong">Menjadi</p>
                  <p className="mt-0.5 text-sm font-semibold">{p.menjadi}</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                {p.alasan}{" "}
                <span className="whitespace-nowrap">
                  Diumumkan {formatTanggal(p.diumumkan, { singkat: true, tahun: false })}.
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
