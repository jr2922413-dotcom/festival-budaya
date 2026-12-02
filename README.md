# Festival Budaya Nusantara — Portal Informasi & Pendaftaran

Tugas 1 mata kuliah Pemrograman Web — Portal Informasi dan Pendaftaran Kegiatan Kampus dengan variasi **FESTIVAL BUDAYA**: peserta memilih pertunjukan yang ingin dihadiri, dan daftar pertunjukan dapat difilter berdasarkan hari.

- **Nama:** Jose Ricardo de Jesus
- **NIM:** 220040022
- **Kelas:** CA254
- **URL GitHub Pages:** https://jr2922413-dotcom.github.io/festival-budaya/

---

## Deskripsi Proyek

Website front-end statis (HTML + CSS + JavaScript native, tanpa framework dan tanpa backend) untuk festival budaya kampus selama 3 hari. Pengunjung dapat melihat informasi acara dan daftar pertunjukan (dengan filter hari), mendaftar melalui formulir yang tervalidasi di sisi klien, dan melihat data pendaftar dalam tabel. Tersedia login simulasi dan halaman peserta terproteksi.

## Daftar Fitur

1. **Informasi kegiatan** — tema, tanggal, lokasi, penyelenggara, dan daftar 7 pertunjukan (tari, musik tradisional, wayang, teater, angklung) selama 3 hari.
2. **Filter pertunjukan berdasarkan hari** — tombol "Semua / Hari 1 / Hari 2 / Hari 3" dengan DOM manipulation; pesan khusus jika hasil kosong.
3. **Multimedia** — gambar SVG buatan sendiri dengan `alt`, serta cuplikan audio gamelan yang dibuat sendiri (WAV sintetis).
4. **Form pendaftaran lengkap** — text, email, tel, select, number (tiket 1–5), date (opsional), radio, dan checkbox pertunjukan per hari + checkbox persetujuan.
5. **Validasi klien dengan JavaScript** — wajib isi, regex email & no. HP (08xx/+62xx, 10–13 digit), tiket bilangan bulat 1–5, minimal 1 pertunjukan, persetujuan wajib; pesan error per field (`role="alert"`) dan pesan sukses setelah submit.
6. **Penyimpanan localStorage** — data pendaftar disimpan sebagai array JSON dan dirender ke tabel (nama, email, pertunjukan, tiket, waktu daftar) dengan tombol hapus per baris dan reset semua; pesan "Belum ada pendaftar" saat kosong.
7. **Login simulasi** — `async/await` dengan delay jaringan buatan (~800–1200 ms), state "Memproses...", tombol nonaktif selama proses, token dummy + waktu kedaluwarsa, disimpan di `sessionStorage`.
8. **Halaman peserta terproteksi** — redirect ke login dengan pesan "Silakan login terlebih dahulu" jika tidak ada sesi/token kedaluwarsa; menampilkan pendaftaran milik email yang login; tombol Logout.
9. **Navigasi dinamis** — menu berubah sesuai status login (Login/Logout/Peserta).
10. **Tampilan responsif** — Flexbox (navbar, filter, footer), CSS Grid (kartu pertunjukan, form), media query mobile/tablet/desktop, tabel dengan `overflow-x: auto`.

## Petunjuk Menjalankan

**Cara 1 — langsung:** buka `index.html` di browser.

**Cara 2 — live server (disarankan):**

```bash
# opsi a: ekstensi Live Server di VS Code (klik kanan index.html -> Open with Live Server)
# opsi b: python
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

**Cara memakai aplikasi:**
1. Buka beranda, lihat informasi acara, coba filter pertunjukan per hari.
2. Buka menu **Pendaftaran**, isi form (pilih minimal satu pertunjukan), submit — data muncul di tabel di bawah.
3. Klik **Login** (kanan atas), masukkan kredensial demo di bawah.
4. Setelah login, menu **Peserta** muncul — halaman itu menampilkan pendaftaran milik email yang login.
5. Klik **Logout** untuk mengakhiri sesi.

## Kredensial Demo

```
Email    : demo@festival.id
Password : festival123
```

## Struktur Folder

```
festival-budaya/
├── index.html          # beranda: info kegiatan + daftar pertunjukan + filter hari
├── daftar.html         # form pendaftaran + tabel data pendaftar
├── login.html          # login demo (async/await)
├── peserta.html        # halaman terproteksi (harus login)
├── css/
│   └── style.css       # seluruh styling (Flexbox, Grid, responsif)
├── js/
│   ├── data.js         # data statis pertunjukan & info acara
│   ├── storage.js      # baca/tulis localStorage (try/catch)
│   ├── auth.js         # login simulasi + sesi sessionStorage
│   ├── register.js     # validasi form + render tabel pendaftar
│   ├── shows.js        # render & filter pertunjukan
│   └── ui.js           # navigasi dinamis sesuai status login
├── assets/             # gambar SVG buatan sendiri + audio gamelan (WAV sintetis)
├── README.md
└── .gitignore
```

## Batasan Keamanan Autentikasi Simulasi

Login pada proyek ini **bukan autentikasi sungguhan**, hanya simulasi di browser:

- Kredensial demo berada di sisi klien (kode `auth.js` bisa dibaca siapa saja).
- Token yang dihasilkan adalah token dummy — tidak diverifikasi server mana pun.
- `sessionStorage`/`localStorage` dapat dilihat dan diubah lewat DevTools.
- Serangan XSS dapat mencuri token/sesi.
- Tidak ada enkripsi saluran khusus dari sisi aplikasi.

Untuk produksi dibutuhkan: backend, hashing password (bcrypt), HTTPS, serta cookie `HttpOnly`/JWT yang diverifikasi server.

## Penjelasan Konsep Web (dikaitkan ke proyek ini)

- **Browser** — aplikasi klien tempat halaman ini dijalankan (Chrome/Firefox). Browser proyek ini yang mengeksekusi JavaScript validasi form, filter pertunjukan, dan membaca localStorage.
- **Client** — pihak yang meminta layanan. Di proyek ini, client adalah laptop/HP pengunjung yang membuka website festival.
- **Server** — pihak yang menyediakan layanan. Proyek ini tidak punya server aplikasi (statis); "server" hanya web server yang mengirim file HTML/CSS/JS. Login pun disimulasikan di client.
- **HTTP vs HTTPS** — protokol transfer data; HTTPS = HTTP + enkripsi TLS. Karena proyek ini hanya front-end tanpa data sensitif sungguhan, HTTP lokal aman untuk praktikum, tetapi GitHub Pages otomatis menyajikan lewat HTTPS.
- **DNS** — sistem yang menerjemahkan nama domain ke IP. Saat membuka `jr2922413-dotcom.github.io`, DNS mencarikan IP server GitHub Pages tujuan.
- **Hosting (static hosting)** — layanan menyimpan dan menyajikan file statis. Proyek ini di-hosting di GitHub Pages: cukup push ke branch `main`, file langsung bisa diakses publik, tanpa backend.
- **CORS** — aturan browser yang membatasi request lintas origin. Proyek ini tidak melakukan request ke domain lain, jadi tidak kena masalah CORS. Jika suatu saat front-end ini memanggil API domain lain, server API tersebut harus mengirim header `Access-Control-Allow-Origin`.

## Skenario Uji Manual & Hasil

| # | Skenario | Hasil |
|---|----------|-------|
| 1 | Buka beranda, klik filter "Hari 2" | Hanya pertunjukan hari-2 yang tampil |
| 2 | Klik filter hari tanpa hasil (jika ada) | Pesan "Tidak ada pertunjukan untuk ..." |
| 3 | Submit form pendaftaran kosong | Error per field: nama, email, HP, jenis, tiket, pertunjukan, persetujuan |
| 4 | Isi email salah format (`abc@`) | Error "Format email tidak valid." |
| 5 | Isi no. HP salah format (`12345`) | Error "Gunakan format 08xx atau +62xx (10–13 digit)." |
| 6 | Isi valid tapi tanpa pertunjukan | Error "Pilih minimal 1 pertunjukan." |
| 7 | Submit valid | Pesan sukses, form reset, tabel terisi data baru |
| 8 | Tabel pendaftar saat localStorage kosong | Pesan "Belum ada pendaftar." |
| 9 | Login dengan password salah | Error "Email atau password salah." setelah delay |
| 10 | Login dengan kredensial demo | "Memproses..." lalu redirect ke peserta.html, menu berubah (Peserta/Logout) |
| 11 | Buka peserta.html tanpa login (tab baru) | Redirect ke login.html dengan pesan "Silakan login terlebih dahulu." |
| 12 | Klik Logout | Sesi sessionStorage terhapus, kembali ke login.html |
| 13 | Buka situs di lebar 375px | Navbar menumpuk vertikal, filter jadi kolom, tabel dapat di-scroll horizontal |
