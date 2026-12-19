import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Clock,
  MapPin,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { LabelWarna } from "@/components/label-warna";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  cariMataKuliah,
  HARI_INI,
  kalenderAkademik,
  mahasiswa,
  mataKuliah,
  MINGGU_KE,
  pengumuman,
  perubahanJadwal,
  tugas,
} from "@/data/simak";
import { buatMeta } from "@/lib/seo";
import { formatRentang, formatTanggal, labelTenggat, namaHari, selisihHari } from "@/lib/tanggal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buatMeta(
      "Dashboard Mahasiswa",
      "Ringkasan jadwal kuliah hari ini, tugas terdekat, pengumuman dosen, dan agenda akademik.",
    ),
  }),
  component: Dashboard,
});

function Dashboard() {
  const hari = namaHari(HARI_INI);
  const kuliahHariIni = mataKuliah.filter((mk) => mk.hari === hari);
  const tugasAktif = tugas
    .filter((t) => !t.selesai)
    .sort((a, b) => a.tenggat.localeCompare(b.tenggat));
  const tugasMendesak = tugasAktif.filter((t) => selisihHari(HARI_INI, t.tenggat) <= 3);
  const perubahanAktif = perubahanJadwal.filter((p) => p.tanggal >= HARI_INI);
  const agendaTerdekat = kalenderAkademik.filter((a) => a.selesai >= HARI_INI).slice(0, 4);

  return (
    <div className="space-y-6">
      <section className="bg-hero overflow-hidden rounded-2xl p-6 text-primary-foreground shadow-soft sm:p-8">
        <p className="text-sm font-medium text-primary-foreground/75">
          {formatTanggal(HARI_INI, { hari: true })} · Minggu ke-{MINGGU_KE} perkuliahan
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Selamat datang, {mahasiswa.panggilan}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
          Hari ini ada {kuliahHariIni.length} perkuliahan dan {tugasMendesak.length} tugas yang
          perlu segera diselesaikan.
        </p>
        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <InfoProfil label="NIM" nilai={mahasiswa.nim} />
          <InfoProfil label="Program studi" nilai={mahasiswa.prodi} />
          <InfoProfil label="Semester" nilai={String(mahasiswa.semester)} />
          <InfoProfil label="Dosen wali" nilai={mahasiswa.dosenWali} />
        </dl>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KartuAngka ikon={TrendingUp} label="IPK" nilai={mahasiswa.ipk.toFixed(2)} ket={`${mahasiswa.sksLulus} SKS lulus`} />
        <KartuAngka ikon={BookOpen} label="SKS diambil" nilai={String(mahasiswa.sksDiambil)} ket={`${mataKuliah.length} mata kuliah`} />
        <KartuAngka ikon={CalendarCheck} label="Kehadiran" nilai={`${mahasiswa.kehadiran}%`} ket="Semester ini" />
        <KartuAngka ikon={ClipboardList} label="Tugas aktif" nilai={String(tugasAktif.length)} ket={`${tugasMendesak.length} mendesak`} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel judul="Jadwal hari ini" ke="/jadwal">
          {kuliahHariIni.length === 0 ? (
            <Kosong>Tidak ada perkuliahan hari ini.</Kosong>
          ) : (
            <ul className="space-y-3">
              {kuliahHariIni.map((mk) => {
                const ubah = perubahanJadwal.find(
                  (p) => p.kodeMk === mk.kode && p.tanggal === HARI_INI,
                );
                return (
                  <li key={mk.kode} className="flex gap-4 rounded-xl border bg-background p-3.5">
                    <div className="w-14 shrink-0 text-center">
                      <p className="text-sm font-bold">{mk.mulai}</p>
                      <p className="text-xs text-muted-foreground">{mk.selesai}</p>
                    </div>
                    <div className="min-w-0 flex-1 border-l-2 border-sky pl-4">
                      <p className="font-semibold leading-snug">{mk.nama}</p>
                      <p className="mt-0.5 truncate text-sm text-muted-foreground">{mk.dosen}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" />
                          {mk.ruang}
                        </span>
                        {ubah ? <LabelWarna warna="kuning">{ubah.jenis}</LabelWarna> : null}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel judul="Tugas terdekat" ke="/tugas">
          <ul className="divide-y">
            {tugasAktif.slice(0, 4).map((t) => {
              const sisa = selisihHari(HARI_INI, t.tenggat);
              return (
                <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{t.judul}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {cariMataKuliah(t.kodeMk)?.nama}
                    </p>
                  </div>
                  <LabelWarna warna={sisa < 0 ? "merah" : sisa <= 3 ? "kuning" : "biru"}>
                    <Clock className="size-3" />
                    {labelTenggat(t.tenggat, HARI_INI)}
                  </LabelWarna>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel judul="Pengumuman terbaru" ke="/pengumuman">
          <ul className="divide-y">
            {pengumuman.slice(0, 3).map((p) => (
              <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  {p.penting ? <LabelWarna warna="merah">Penting</LabelWarna> : null}
                  <span className="text-xs text-muted-foreground">
                    {formatTanggal(p.tanggal, { singkat: true, tahun: false })} ·{" "}
                    {cariMataKuliah(p.kodeMk)?.nama}
                  </span>
                </div>
                <p className="mt-1 font-medium leading-snug">{p.judul}</p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel judul="Perubahan jadwal minggu ini" ke="/perubahan-jadwal">
          <ul className="divide-y">
            {perubahanAktif.map((p) => (
              <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="truncate font-medium">{cariMataKuliah(p.kodeMk)?.nama}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatTanggal(p.tanggal, { hari: true, singkat: true, tahun: false })} →{" "}
                    {p.menjadi}
                  </p>
                </div>
                <LabelWarna warna={p.jenis === "Dibatalkan" ? "merah" : "kuning"}>{p.jenis}</LabelWarna>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel judul="Agenda akademik terdekat" ke="/kalender">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {agendaTerdekat.map((a) => (
            <li key={a.id} className="rounded-xl border bg-background p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-strong">
                {formatRentang(a.mulai, a.selesai)}
              </p>
              <p className="mt-1.5 font-medium leading-snug">{a.judul}</p>
              <p className="mt-1 text-xs text-muted-foreground">{a.kategori}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function InfoProfil({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-primary-foreground/65">{label}</dt>
      <dd className="font-semibold">{nilai}</dd>
    </div>
  );
}

function KartuAngka({
  ikon: Ikon,
  label,
  nilai,
  ket,
}: {
  ikon: LucideIcon;
  label: string;
  nilai: string;
  ket: string;
}) {
  return (
    <Card className="shadow-soft">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-muted-foreground">{label}</p>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-sky-strong">
            <Ikon className="size-4" />
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{nilai}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{ket}</p>
      </CardContent>
    </Card>
  );
}

function Panel({
  judul,
  ke,
  children,
}: {
  judul: string;
  ke: "/jadwal" | "/tugas" | "/pengumuman" | "/perubahan-jadwal" | "/kalender";
  children: ReactNode;
}) {
  return (
    <Card className="shadow-soft">
      <CardHeader className="flex-row items-center justify-between gap-3 space-y-0 p-5 pb-4">
        <CardTitle className="min-w-0 truncate text-base font-bold">{judul}</CardTitle>
        <Link
          to={ke}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-sky-strong hover:underline"
        >
          Lihat semua
          <ArrowRight className="size-3.5" />
        </Link>
      </CardHeader>
      <CardContent className="p-5 pt-0">{children}</CardContent>
    </Card>
  );
}

function Kosong({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
      {children}
    </p>
  );
}
