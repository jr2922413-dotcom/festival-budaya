// data.js — Data statis pertunjukan Festival Budaya Nusantara (3 hari).
// Dibaca oleh shows.js (render + filter) dan register.js (checkbox pilihan pertunjukan).

const INFO_ACARA = {
  nama: 'Festival Budaya Nusantara 2026',
  tema: 'Merayakan Keberagaman Budaya Indonesia',
  tanggal: '13–15 Februari 2026 (Jumat s.d. Minggu)',
  lokasi: 'Lapangan Utama Kampus, Jl. Pendidikan No. 1',
  penyelenggara: 'BEM Kampus — Divisi Seni dan Budaya',
};

const HARI_LIST = [
  { id: 'hari-1', label: 'Hari 1 — Jumat, 13 Feb' },
  { id: 'hari-2', label: 'Hari 2 — Sabtu, 14 Feb' },
  { id: 'hari-3', label: 'Hari 3 — Minggu, 15 Feb' },
];

// Cat: id dipakai sebagai value checkbox pendaftaran dan pencocokan tabel peserta.
const PERTUNJUKAN = [
  {
    id: 'tari-pegunungan',
    judul: 'Tari Sigale Gale',
    hari: 'hari-1',
    jam: '16.00–17.00 WIB',
    lokasi: 'Panggung Utama',
    deskripsi: 'Tarian patung raksasa yang bisa bergerak dari budaya Batak, Toba.',
    gambar: 'assets/tari-sigale.svg',
  },
  {
    id: 'gamelan-pembuka',
    judul: 'Gamelan Sekar Sekar',
    hari: 'hari-1',
    jam: '19.00–20.30 WIB',
    lokasi: 'Panggung Utama',
    deskripsi: 'Pembukaan festival dengan gending Jawa yang syahdu.',
    gambar: 'assets/gamelan.svg',
  },
  {
    id: 'wayang-kulit',
    judul: 'Wayang Kulit: Petualangan Arjuna',
    hari: 'hari-2',
    jam: '13.00–16.00 WIB',
    lokasi: 'Pendopo Kampus',
    deskripsi: 'Pementasan wayang kulit semalam dengan dhalang muda berbakat.',
    gambar: 'assets/wayang.svg',
  },
  {
    id: 'tari-jaipong',
    judul: 'Jaipong Manggung',
    hari: 'hari-2',
    jam: '17.30–18.30 WIB',
    lokasi: 'Panggung Utama',
    deskripsi: 'Energi tinggi dari Sunda, penari berinteraksi dengan penonton.',
    gambar: 'assets/jaipong.svg',
  },
  {
    id: 'teater-legenda',
    judul: 'Teater: Legenda Danau Toba',
    hari: 'hari-2',
    jam: '19.30–21.00 WIB',
    lokasi: 'Teater Mini',
    deskripsi: 'Drama musikal legenda asal usul Danau Toba dan Samosir.',
    gambar: 'assets/teater.svg',
  },
  {
    id: 'angklung massal',
    judul: 'Angklung Massal: Wiwitan',
    hari: 'hari-3',
    jam: '14.00–15.30 WIB',
    lokasi: 'Panggung Utama',
    deskripsi: 'Angklung interaktif dari Bandung — seluruh penonton ikut memainkan.',
    gambar: 'assets/angklung.svg',
  },
  {
    id: 'tari-pendet',
    judul: 'Tari Pendet Penutup',
    hari: 'hari-3',
    jam: '18.00–19.00 WIB',
    lokasi: 'Panggung Utama',
    deskripsi: 'Penutup festival dengan tari penyambutan penuh keanggunan Bali.',
    gambar: 'assets/pendet.svg',
  },
];
