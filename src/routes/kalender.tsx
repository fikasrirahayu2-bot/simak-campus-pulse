import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/page-header";
import {
  BULAN_KALENDER,
  HARI_INI,
  kalenderAkademik,
  SEMESTER_AKTIF,
  type KategoriAgenda,
} from "@/data/simak";
import { buatMeta } from "@/lib/seo";
import { formatRentang, NAMA_BULAN } from "@/lib/tanggal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kalender")({
  validateSearch: (search: Record<string, unknown>): { bulan?: string } => {
    const bulan = search["bulan"];
    return typeof bulan === "string" ? { bulan } : {};
  },
  head: () => ({
    meta: buatMeta(
      "Kalender Akademik",
      "Tanggal penting semester: masa kuliah, ujian, libur, dan batas administrasi.",
    ),
  }),
  component: Kalender,
});

const WARNA_KATEGORI: Record<KategoriAgenda, { titik: string; kotak: string }> = {
  Perkuliahan: { titik: "bg-sky-strong", kotak: "bg-secondary text-sky-strong" },
  Ujian: { titik: "bg-primary", kotak: "bg-primary text-primary-foreground" },
  Libur: { titik: "bg-destructive", kotak: "bg-destructive/10 text-destructive" },
  Administrasi: { titik: "bg-warning", kotak: "bg-warning/12 text-warning" },
  Kegiatan: { titik: "bg-success", kotak: "bg-success/10 text-success" },
};

const HARI_SINGKAT = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const duaDigit = (n: number) => String(n).padStart(2, "0");

function Kalender() {
  const { bulan } = Route.useSearch();
  const bulanIni = HARI_INI.slice(0, 7);
  const aktif = BULAN_KALENDER.find((b) => b === bulan) ?? bulanIni;
  const indeks = BULAN_KALENDER.findIndex((b) => b === aktif);
  const sebelum = indeks > 0 ? BULAN_KALENDER[indeks - 1] : undefined;
  const sesudah = indeks >= 0 ? BULAN_KALENDER[indeks + 1] : undefined;

  const [tahunTeks, bulanTeks] = aktif.split("-");
  const tahun = Number(tahunTeks);
  const nomorBulan = Number(bulanTeks);
  const jumlahHari = new Date(Date.UTC(tahun, nomorBulan, 0)).getUTCDate();
  // Senin sebagai kolom pertama.
  const geser = (new Date(Date.UTC(tahun, nomorBulan - 1, 1)).getUTCDay() + 6) % 7;
  const sel: (string | null)[] = [
    ...Array.from({ length: geser }, () => null),
    ...Array.from({ length: jumlahHari }, (_, i) => `${aktif}-${duaDigit(i + 1)}`),
  ];

  const awal = `${aktif}-01`;
  const akhir = `${aktif}-${duaDigit(jumlahHari)}`;
  const agendaBulan = kalenderAkademik.filter((a) => a.mulai <= akhir && a.selesai >= awal);

  return (
    <div>
      <PageHeader judul="Kalender Akademik" deskripsi={SEMESTER_AKTIF} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="rounded-xl border bg-card p-3 shadow-soft sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <TombolBulan bulan={sebelum} label="Bulan sebelumnya">
              <ChevronLeft className="size-4" />
            </TombolBulan>
            <h2 className="text-lg font-bold">
              {NAMA_BULAN[nomorBulan - 1]} {tahun}
            </h2>
            <TombolBulan bulan={sesudah} label="Bulan berikutnya">
              <ChevronRight className="size-4" />
            </TombolBulan>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground">
            {HARI_SINGKAT.map((h) => (
              <div key={h} className="py-1.5">
                {h}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {sel.map((tgl, i) => {
              if (!tgl) return <div key={`kosong-${i}`} />;
              const agenda = agendaBulan.filter((a) => a.mulai <= tgl && a.selesai >= tgl);
              const hariIni = tgl === HARI_INI;
              return (
                <div
                  key={tgl}
                  className={cn(
                    "flex min-h-14 flex-col gap-1 rounded-lg border p-1.5 sm:min-h-24 sm:p-2",
                    hariIni ? "border-sky-strong bg-secondary/60" : "border-transparent bg-muted/50",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-6 items-center justify-center rounded-full text-xs font-semibold",
                      hariIni && "bg-primary text-primary-foreground",
                    )}
                  >
                    {Number(tgl.slice(8))}
                  </span>
                  <div className="flex flex-wrap gap-1 sm:hidden">
                    {agenda.map((a) => (
                      <span
                        key={a.id}
                        className={cn("size-1.5 rounded-full", WARNA_KATEGORI[a.kategori].titik)}
                      />
                    ))}
                  </div>
                  <div className="hidden min-w-0 flex-col gap-1 sm:flex">
                    {agenda.map((a) => (
                      <span
                        key={a.id}
                        title={a.judul}
                        className={cn(
                          "truncate rounded px-1.5 py-0.5 text-[11px] font-medium leading-tight",
                          WARNA_KATEGORI[a.kategori].kotak,
                        )}
                      >
                        {a.judul}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
            {(Object.keys(WARNA_KATEGORI) as KategoriAgenda[]).map((k) => (
              <li key={k} className="inline-flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full", WARNA_KATEGORI[k].titik)} />
                {k}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border bg-card p-5 shadow-soft">
          <h2 className="text-base font-bold">Agenda bulan ini</h2>
          {agendaBulan.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Tidak ada agenda khusus. Perkuliahan berjalan seperti biasa.
            </p>
          ) : (
            <ul className="mt-4 space-y-4">
              {agendaBulan.map((a) => (
                <li key={a.id} className="flex gap-3">
                  <span
                    className={cn("mt-1.5 size-2 shrink-0 rounded-full", WARNA_KATEGORI[a.kategori].titik)}
                  />
                  <div className="min-w-0">
                    <p className="font-medium leading-snug">{a.judul}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatRentang(a.mulai, a.selesai)} · {a.kategori}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function TombolBulan({
  bulan,
  label,
  children,
}: {
  bulan: string | undefined;
  label: string;
  children: ReactNode;
}) {
  const kelas = "flex size-9 items-center justify-center rounded-lg border transition-colors";
  if (!bulan) {
    return (
      <span aria-hidden className={cn(kelas, "opacity-30")}>
        {children}
      </span>
    );
  }
  return (
    <Link
      to="/kalender"
      search={{ bulan }}
      aria-label={label}
      className={cn(kelas, "hover:bg-accent hover:text-accent-foreground")}
    >
      {children}
    </Link>
  );
}
