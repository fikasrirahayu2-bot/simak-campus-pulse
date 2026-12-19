import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, User, Users } from "lucide-react";
import { useState } from "react";

import { LabelWarna } from "@/components/label-warna";
import { PageHeader } from "@/components/page-header";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { cariMataKuliah, HARI_INI, tugas } from "@/data/simak";
import { buatMeta } from "@/lib/seo";
import { formatTanggal, labelTenggat, selisihHari } from "@/lib/tanggal";
import { cn } from "@/lib/utils";

const SARINGAN = [
  { nilai: "semua", label: "Semua" },
  { nilai: "belum", label: "Belum selesai" },
  { nilai: "selesai", label: "Selesai" },
] as const;

export const Route = createFileRoute("/tugas")({
  validateSearch: (search: Record<string, unknown>): { status?: string } => {
    const status = search["status"];
    return typeof status === "string" ? { status } : {};
  },
  head: () => ({
    meta: buatMeta(
      "Daftar Tugas",
      "Semua tugas kuliah beserta tenggat pengumpulan dan status pengerjaannya.",
    ),
  }),
  component: HalamanTugas,
});

function HalamanTugas() {
  const { status } = Route.useSearch();
  const saringan = SARINGAN.find((s) => s.nilai === status)?.nilai ?? "semua";
  const [selesai, setSelesai] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(tugas.map((t) => [t.id, t.selesai])),
  );

  const sudah = (id: string) => selesai[id] === true;
  const jumlahSelesai = tugas.filter((t) => sudah(t.id)).length;
  const persen = Math.round((jumlahSelesai / tugas.length) * 100);
  const jumlah = {
    semua: tugas.length,
    belum: tugas.length - jumlahSelesai,
    selesai: jumlahSelesai,
  };

  const daftar = tugas
    .filter((t) => saringan === "semua" || (saringan === "selesai") === sudah(t.id))
    .sort((a, b) => Number(sudah(a.id)) - Number(sudah(b.id)) || a.tenggat.localeCompare(b.tenggat));

  return (
    <div>
      <PageHeader
        judul="Daftar Tugas"
        deskripsi="Pantau tenggat dan tandai tugas yang sudah dikumpulkan."
      />

      <div className="mb-5 rounded-xl border bg-card p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3 text-sm">
          <p className="font-semibold">
            {jumlahSelesai} dari {tugas.length} tugas selesai
          </p>
          <p className="font-bold text-sky-strong">{persen}%</p>
        </div>
        <Progress value={persen} className="mt-3 h-2" aria-label="Kemajuan tugas" />
      </div>

      <nav aria-label="Saring tugas" className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {SARINGAN.map((s) => (
          <Link
            key={s.nilai}
            to="/tugas"
            search={s.nilai === "semua" ? {} : { status: s.nilai }}
            aria-current={s.nilai === saringan ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              s.nilai === saringan
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {s.label} <span className="opacity-70">({jumlah[s.nilai]})</span>
          </Link>
        ))}
      </nav>

      {daftar.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          Tidak ada tugas pada kategori ini.
        </p>
      ) : (
        <ul className="space-y-3">
          {daftar.map((t) => {
            const beres = sudah(t.id);
            const sisa = selisihHari(HARI_INI, t.tenggat);
            const IkonJenis = t.jenis === "Kelompok" ? Users : User;
            return (
              <li
                key={t.id}
                className={cn(
                  "flex gap-4 rounded-xl border bg-card p-4 shadow-soft sm:p-5",
                  beres && "bg-muted/60 shadow-none",
                )}
              >
                <Checkbox
                  checked={beres}
                  onCheckedChange={(nilai) =>
                    setSelesai((lama) => ({ ...lama, [t.id]: nilai === true }))
                  }
                  aria-label={`Tandai selesai: ${t.judul}`}
                  className="mt-1 size-5 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-sky-strong">
                        {cariMataKuliah(t.kodeMk)?.nama}
                      </p>
                      <h2
                        className={cn(
                          "mt-0.5 font-semibold leading-snug",
                          beres && "text-muted-foreground line-through",
                        )}
                      >
                        {t.judul}
                      </h2>
                    </div>
                    <div>
                      {beres ? (
                        <LabelWarna warna="hijau">Selesai</LabelWarna>
                      ) : (
                        <LabelWarna warna={sisa < 0 ? "merah" : sisa <= 3 ? "kuning" : "biru"}>
                          {labelTenggat(t.tenggat, HARI_INI)}
                        </LabelWarna>
                      )}
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{t.deskripsi}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="size-3.5" />
                      {formatTanggal(t.tenggat, { hari: true, singkat: true })}, {t.jam}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <IkonJenis className="size-3.5" />
                      {t.jenis}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
