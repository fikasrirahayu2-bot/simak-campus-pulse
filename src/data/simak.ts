// Contoh data untuk tahap awal. Nantinya diganti dengan data asli dari sistem kampus.

/** Tanggal "hari ini" pada contoh data, agar seluruh halaman konsisten. */
export const HARI_INI = "2026-12-14";
export const SEMESTER_AKTIF = "Semester Ganjil 2026/2027";
export const MINGGU_KE = 15;

export const mahasiswa = {
  nama: "Fika Sri Rahayu",
  panggilan: "Fika",
  inisial: "FR",
  nim: "2610201015",
  prodi: "Manajemen Pendidikan Islam",
  fakultas: "Fakultas Tarbiyah dan Keguruan",
  semester: 2,
  dosenWali: "Dr. Rina Kusumawati, M.Kom.",
  ipk: 3.72,
  sksLulus: 82,
  sksDiambil: 20,
  kehadiran: 94,
};

export const HARI_KULIAH = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"] as const;
export type HariKuliah = (typeof HARI_KULIAH)[number];

export type MataKuliah = {
  kode: string;
  nama: string;
  sks: number;
  dosen: string;
  hari: HariKuliah;
  mulai: string;
  selesai: string;
  ruang: string;
};

export const mataKuliah: MataKuliah[] = [
  {
    kode: "SI501",
    nama: "Analisis dan Perancangan Sistem Informasi",
    sks: 3,
    dosen: "Dr. Rina Kusumawati, M.Kom.",
    hari: "Senin",
    mulai: "08.00",
    selesai: "10.30",
    ruang: "Ruang B.302",
  },
  {
    kode: "SI502",
    nama: "Basis Data Lanjut",
    sks: 3,
    dosen: "Ahmad Fauzi, S.Kom., M.T.",
    hari: "Senin",
    mulai: "13.00",
    selesai: "15.30",
    ruang: "Lab Komputer 2",
  },
  {
    kode: "SI503",
    nama: "Pemrograman Web",
    sks: 3,
    dosen: "Dimas Prasetyo, M.Kom.",
    hari: "Selasa",
    mulai: "09.00",
    selesai: "11.30",
    ruang: "Lab Komputer 1",
  },
  {
    kode: "SI504",
    nama: "Manajemen Proyek Teknologi Informasi",
    sks: 3,
    dosen: "Dr. Hendra Wijaya, M.M.",
    hari: "Rabu",
    mulai: "08.00",
    selesai: "10.30",
    ruang: "Ruang A.201",
  },
  {
    kode: "SI505",
    nama: "Interaksi Manusia dan Komputer",
    sks: 3,
    dosen: "Sari Indah Lestari, M.Ds.",
    hari: "Rabu",
    mulai: "13.00",
    selesai: "15.30",
    ruang: "Ruang B.105",
  },
  {
    kode: "SI506",
    nama: "Statistika dan Probabilitas",
    sks: 3,
    dosen: "Prof. Dr. Bambang Sutrisno",
    hari: "Kamis",
    mulai: "10.00",
    selesai: "12.30",
    ruang: "Ruang A.304",
  },
  {
    kode: "SI507",
    nama: "Kewirausahaan Digital",
    sks: 2,
    dosen: "Maya Anggraini, S.E., M.B.A.",
    hari: "Jumat",
    mulai: "08.00",
    selesai: "09.40",
    ruang: "Ruang C.101",
  },
];

export function cariMataKuliah(kode: string) {
  return mataKuliah.find((mk) => mk.kode === kode);
}

export type Pengumuman = {
  id: string;
  kodeMk: string;
  judul: string;
  isi: string;
  tanggal: string;
  penting: boolean;
};

export const pengumuman: Pengumuman[] = [
  {
    id: "p1",
    kodeMk: "SI503",
    judul: "Presentasi proyek akhir dimulai minggu depan",
    isi: "Presentasi proyek akhir dilaksanakan pada 22 Desember sesuai urutan kelompok yang sudah dibagikan. Setiap kelompok mendapat waktu 15 menit termasuk tanya jawab. Pastikan aplikasi sudah dapat dijalankan sebelum sesi dimulai.",
    tanggal: "2026-12-14",
    penting: true,
  },
  {
    id: "p2",
    kodeMk: "SI501",
    judul: "Kisi-kisi Ujian Akhir Semester",
    isi: "Kisi-kisi UAS sudah diunggah ke e-learning. Materi mencakup pertemuan 8 sampai 14, dengan penekanan pada pemodelan UML dan perancangan basis data. Ujian bersifat buku tertutup.",
    tanggal: "2026-12-13",
    penting: true,
  },
  {
    id: "p3",
    kodeMk: "SI502",
    judul: "Nilai kuis 3 sudah dapat dilihat",
    isi: "Nilai kuis 3 telah diumumkan di e-learning. Mahasiswa yang ingin mengajukan koreksi nilai dapat menghubungi asisten praktikum paling lambat hari Jumat.",
    tanggal: "2026-12-11",
    penting: false,
  },
  {
    id: "p4",
    kodeMk: "SI506",
    judul: "Materi tambahan regresi linier",
    isi: "Slide dan contoh soal tambahan untuk bab regresi linier sudah tersedia. Silakan dipelajari sebelum mengerjakan latihan soal yang dikumpulkan minggu ini.",
    tanggal: "2026-12-10",
    penting: false,
  },
  {
    id: "p5",
    kodeMk: "SI504",
    judul: "Kuliah tamu bersama praktisi industri",
    isi: "Pertemuan tanggal 18 Desember diisi kuliah tamu tentang pengelolaan proyek dengan metode Agile oleh praktisi dari perusahaan teknologi. Kehadiran dihitung sebagai presensi perkuliahan.",
    tanggal: "2026-12-09",
    penting: false,
  },
  {
    id: "p6",
    kodeMk: "SI505",
    judul: "Pembagian kelompok evaluasi prototipe",
    isi: "Daftar kelompok penguji untuk evaluasi prototipe sudah dibagikan. Setiap kelompok menguji prototipe dari dua kelompok lain dan mengisi lembar evaluasi yang disediakan.",
    tanggal: "2026-12-07",
    penting: false,
  },
];

export type JenisPerubahan = "Pindah ruang" | "Kuliah daring" | "Ganti jadwal" | "Dibatalkan";

export type PerubahanJadwal = {
  id: string;
  kodeMk: string;
  jenis: JenisPerubahan;
  /** Tanggal perkuliahan yang terdampak. */
  tanggal: string;
  semula: string;
  menjadi: string;
  alasan: string;
  diumumkan: string;
};

export const perubahanJadwal: PerubahanJadwal[] = [
  {
    id: "j1",
    kodeMk: "SI502",
    jenis: "Pindah ruang",
    tanggal: "2026-12-14",
    semula: "13.00–15.30 · Lab Komputer 2",
    menjadi: "13.00–15.30 · Lab Komputer 4",
    alasan: "Lab Komputer 2 sedang dalam perawatan perangkat.",
    diumumkan: "2026-12-12",
  },
  {
    id: "j2",
    kodeMk: "SI503",
    jenis: "Kuliah daring",
    tanggal: "2026-12-15",
    semula: "09.00–11.30 · Lab Komputer 1",
    menjadi: "09.00–11.30 · Daring melalui Zoom",
    alasan: "Dosen sedang bertugas di luar kota. Tautan dibagikan lewat grup kelas.",
    diumumkan: "2026-12-13",
  },
  {
    id: "j3",
    kodeMk: "SI504",
    jenis: "Ganti jadwal",
    tanggal: "2026-12-16",
    semula: "Rabu, 16 Des · 08.00–10.30 · Ruang A.201",
    menjadi: "Jumat, 18 Des · 13.00–15.30 · Ruang A.201",
    alasan: "Disesuaikan dengan jadwal kuliah tamu praktisi industri.",
    diumumkan: "2026-12-09",
  },
  {
    id: "j4",
    kodeMk: "SI506",
    jenis: "Dibatalkan",
    tanggal: "2026-12-17",
    semula: "10.00–12.30 · Ruang A.304",
    menjadi: "Kuliah ditiadakan, diganti tugas mandiri",
    alasan: "Dosen menghadiri rapat senat universitas.",
    diumumkan: "2026-12-14",
  },
  {
    id: "j5",
    kodeMk: "SI505",
    jenis: "Ganti jadwal",
    tanggal: "2026-12-09",
    semula: "Rabu, 9 Des · 13.00–15.30 · Ruang B.105",
    menjadi: "Sabtu, 12 Des · 09.00–11.30 · Ruang B.105",
    alasan: "Kuliah pengganti karena dosen mengikuti seminar.",
    diumumkan: "2026-12-04",
  },
];

export type Tugas = {
  id: string;
  kodeMk: string;
  judul: string;
  deskripsi: string;
  tenggat: string;
  jam: string;
  jenis: "Individu" | "Kelompok";
  selesai: boolean;
};

export const tugas: Tugas[] = [
  {
    id: "t1",
    kodeMk: "SI502",
    judul: "Praktikum 8: Optimasi Query",
    deskripsi: "Laporan hasil pengujian indeks dan analisis rencana eksekusi query.",
    tenggat: "2026-12-12",
    jam: "23.59",
    jenis: "Individu",
    selesai: false,
  },
  {
    id: "t2",
    kodeMk: "SI501",
    judul: "Laporan Use Case dan Activity Diagram",
    deskripsi: "Dokumen pemodelan untuk studi kasus sistem informasi perpustakaan.",
    tenggat: "2026-12-15",
    jam: "23.59",
    jenis: "Kelompok",
    selesai: false,
  },
  {
    id: "t3",
    kodeMk: "SI502",
    judul: "Praktikum 9: Stored Procedure dan Trigger",
    deskripsi: "Kumpulkan skrip SQL beserta tangkapan layar hasil pengujian.",
    tenggat: "2026-12-16",
    jam: "16.00",
    jenis: "Individu",
    selesai: false,
  },
  {
    id: "t4",
    kodeMk: "SI506",
    judul: "Latihan Soal Regresi Linier",
    deskripsi: "Kerjakan soal nomor 1–10 pada modul bab 9, tulis tangan lalu pindai.",
    tenggat: "2026-12-17",
    jam: "12.00",
    jenis: "Individu",
    selesai: false,
  },
  {
    id: "t5",
    kodeMk: "SI503",
    judul: "Proyek Akhir: Aplikasi Web CRUD",
    deskripsi: "Unggah kode sumber, dokumentasi singkat, dan video demo aplikasi.",
    tenggat: "2026-12-21",
    jam: "23.59",
    jenis: "Kelompok",
    selesai: false,
  },
  {
    id: "t6",
    kodeMk: "SI504",
    judul: "Dokumen Project Charter",
    deskripsi: "Susun project charter untuk proyek TI yang dipilih kelompok.",
    tenggat: "2026-12-22",
    jam: "08.00",
    jenis: "Kelompok",
    selesai: false,
  },
  {
    id: "t7",
    kodeMk: "SI505",
    judul: "Prototipe High-Fidelity",
    deskripsi: "Prototipe interaktif di Figma lengkap dengan alur utama pengguna.",
    tenggat: "2026-12-23",
    jam: "23.59",
    jenis: "Kelompok",
    selesai: false,
  },
  {
    id: "t8",
    kodeMk: "SI507",
    judul: "Business Model Canvas",
    deskripsi: "BMC untuk ide usaha digital masing-masing kelompok.",
    tenggat: "2026-12-11",
    jam: "23.59",
    jenis: "Kelompok",
    selesai: true,
  },
  {
    id: "t9",
    kodeMk: "SI505",
    judul: "Evaluasi Heuristik Aplikasi",
    deskripsi: "Analisis 10 prinsip heuristik Nielsen pada aplikasi pilihan.",
    tenggat: "2026-12-09",
    jam: "23.59",
    jenis: "Individu",
    selesai: true,
  },
];

export type KategoriAgenda = "Perkuliahan" | "Ujian" | "Libur" | "Administrasi" | "Kegiatan";

export type Agenda = {
  id: string;
  judul: string;
  mulai: string;
  selesai: string;
  kategori: KategoriAgenda;
};

export const kalenderAkademik: Agenda[] = [
  { id: "a1", judul: "Awal perkuliahan semester ganjil", mulai: "2026-09-07", selesai: "2026-09-07", kategori: "Perkuliahan" },
  { id: "a2", judul: "Batas perubahan KRS", mulai: "2026-09-14", selesai: "2026-09-18", kategori: "Administrasi" },
  { id: "a3", judul: "Dies Natalis universitas", mulai: "2026-10-09", selesai: "2026-10-09", kategori: "Kegiatan" },
  { id: "a4", judul: "Ujian Tengah Semester", mulai: "2026-10-26", selesai: "2026-11-06", kategori: "Ujian" },
  { id: "a5", judul: "Pengumuman nilai UTS", mulai: "2026-11-20", selesai: "2026-11-20", kategori: "Administrasi" },
  { id: "a6", judul: "Seminar Nasional Teknologi Informasi", mulai: "2026-12-19", selesai: "2026-12-19", kategori: "Kegiatan" },
  { id: "a7", judul: "Akhir perkuliahan semester ganjil", mulai: "2026-12-24", selesai: "2026-12-24", kategori: "Perkuliahan" },
  { id: "a8", judul: "Libur Hari Raya Natal", mulai: "2026-12-25", selesai: "2026-12-25", kategori: "Libur" },
  { id: "a9", judul: "Minggu tenang", mulai: "2026-12-28", selesai: "2026-12-31", kategori: "Perkuliahan" },
  { id: "a10", judul: "Libur Tahun Baru", mulai: "2027-01-01", selesai: "2027-01-01", kategori: "Libur" },
  { id: "a11", judul: "Ujian Akhir Semester", mulai: "2027-01-04", selesai: "2027-01-15", kategori: "Ujian" },
  { id: "a12", judul: "Pembayaran UKT semester genap", mulai: "2027-01-18", selesai: "2027-01-29", kategori: "Administrasi" },
  { id: "a13", judul: "Pengumuman nilai akhir", mulai: "2027-01-25", selesai: "2027-01-25", kategori: "Administrasi" },
  { id: "a14", judul: "Pengisian KRS semester genap", mulai: "2027-02-01", selesai: "2027-02-05", kategori: "Administrasi" },
  { id: "a15", judul: "Awal perkuliahan semester genap", mulai: "2027-02-08", selesai: "2027-02-08", kategori: "Perkuliahan" },
];

/** Bulan yang bisa dibuka di kalender akademik. */
export const BULAN_KALENDER = ["2026-09", "2026-10", "2026-11", "2026-12", "2027-01", "2027-02"] as const;
