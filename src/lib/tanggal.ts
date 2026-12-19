export const NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] as const;

export const NAMA_BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

function urai(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { tahun: y ?? 1970, bulan: m ?? 1, tanggal: d ?? 1 };
}

function keUtc(iso: string) {
  const t = urai(iso);
  return Date.UTC(t.tahun, t.bulan - 1, t.tanggal);
}

export function namaHari(iso: string) {
  return NAMA_HARI[new Date(keUtc(iso)).getUTCDay()] ?? "";
}

/** Contoh: "14 Desember 2026", atau "Senin, 14 Des" dengan opsi. */
export function formatTanggal(
  iso: string,
  opsi: { hari?: boolean; singkat?: boolean; tahun?: boolean } = {},
) {
  const t = urai(iso);
  const bulanPenuh = NAMA_BULAN[t.bulan - 1] ?? "";
  const bulan = opsi.singkat ? bulanPenuh.slice(0, 3) : bulanPenuh;
  const tahun = opsi.tahun === false ? "" : ` ${t.tahun}`;
  const awalan = opsi.hari ? `${namaHari(iso)}, ` : "";
  return `${awalan}${t.tanggal} ${bulan}${tahun}`;
}

export function formatRentang(mulai: string, selesai: string) {
  if (mulai === selesai) return formatTanggal(mulai, { singkat: true });
  const a = urai(mulai);
  const b = urai(selesai);
  if (a.tahun === b.tahun && a.bulan === b.bulan) {
    return `${a.tanggal}–${formatTanggal(selesai, { singkat: true })}`;
  }
  const tahunAwal = a.tahun === b.tahun ? { tahun: false } : {};
  return `${formatTanggal(mulai, { singkat: true, ...tahunAwal })} – ${formatTanggal(selesai, { singkat: true })}`;
}

/** Jumlah hari dari `dari` sampai `ke` (negatif bila sudah lewat). */
export function selisihHari(dari: string, ke: string) {
  return Math.round((keUtc(ke) - keUtc(dari)) / 86_400_000);
}

export function labelTenggat(tenggat: string, hariIni: string) {
  const sisa = selisihHari(hariIni, tenggat);
  if (sisa < 0) return `Terlambat ${-sisa} hari`;
  if (sisa === 0) return "Hari ini";
  if (sisa === 1) return "Besok";
  return `${sisa} hari lagi`;
}
