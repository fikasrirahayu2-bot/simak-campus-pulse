import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, User } from "lucide-react";

import { LabelWarna } from "@/components/label-warna";
import { PageHeader } from "@/components/page-header";
import {
  HARI_INI,
  HARI_KULIAH,
  mahasiswa,
  mataKuliah,
  perubahanJadwal,
  SEMESTER_AKTIF,
  type HariKuliah,
} from "@/data/simak";
import { buatMeta } from "@/lib/seo";
import { namaHari } from "@/lib/tanggal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/jadwal")({
  validateSearch: (search: Record<string, unknown>): { hari?: string } => {
    const hari = search["hari"];
    return typeof hari === "string" ? { hari } : {};
  },
  head: () => ({
    meta: buatMeta(
      "Jadwal Perkuliahan",
      "Jadwal kuliah mingguan lengkap dengan jam, ruang, dan dosen pengampu.",
    ),
  }),
  component: Jadwal,
});

function Jadwal() {
  const { hari } = Route.useSearch();
  const hariSekarang = namaHari(HARI_INI);
  const hariDipilih: HariKuliah =
    HARI_KULIAH.find((h) => h === hari) ?? HARI_KULIAH.find((h) => h === hariSekarang) ?? "Senin";
  const mkBerubah = new Set(
    perubahanJadwal.filter((p) => p.tanggal >= HARI_INI).map((p) => p.kodeMk),
  );

  return (
    <div>
      <PageHeader
        judul="Jadwal Perkuliahan"
        deskripsi={`${SEMESTER_AKTIF} · ${mataKuliah.length} mata kuliah · ${mahasiswa.sksDiambil} SKS`}
      />

      <nav aria-label="Pilih hari" className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {HARI_KULIAH.map((h) => (
          <Link
            key={h}
            to="/jadwal"
            search={{ hari: h }}
            aria-current={h === hariDipilih ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              h === hariDipilih
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {h}
          </Link>
        ))}
      </nav>

      <div className="grid gap-4 lg:grid-cols-5">
        {HARI_KULIAH.map((h) => {
          const daftar = mataKuliah.filter((mk) => mk.hari === h);
          return (
            <section
              key={h}
              aria-label={`Jadwal hari ${h}`}
              className={cn("min-w-0", h === hariDipilih ? "block" : "hidden lg:block")}
            >
              <div
                className={cn(
                  "mb-3 hidden items-center justify-between rounded-lg px-3 py-2 lg:flex",
                  h === hariSekarang ? "bg-primary text-primary-foreground" : "bg-secondary",
                )}
              >
                <h2 className="text-sm font-bold">{h}</h2>
                {h === hariSekarang ? <span className="text-xs font-medium">Hari ini</span> : null}
              </div>
              <ul className="space-y-3">
                {daftar.map((mk) => (
                  <li key={mk.kode} className="rounded-xl border bg-card p-4 shadow-soft">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-strong">
                        <Clock className="size-3.5" />
                        {mk.mulai}–{mk.selesai}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">{mk.sks} SKS</span>
                    </div>
                    <h3 className="mt-2 font-semibold leading-snug">{mk.nama}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{mk.kode}</p>
                    <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      <p className="flex items-start gap-2">
                        <User className="mt-0.5 size-3.5 shrink-0" />
                        <span className="min-w-0">{mk.dosen}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 size-3.5 shrink-0" />
                        <span className="min-w-0">{mk.ruang}</span>
                      </p>
                    </div>
                    {mkBerubah.has(mk.kode) ? (
                      <Link to="/perubahan-jadwal" className="mt-3 inline-block">
                        <LabelWarna warna="kuning">Ada perubahan minggu ini</LabelWarna>
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
