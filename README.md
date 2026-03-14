# SIAKAR Indonesia 🇮🇩
**Sistem Informasi Angkatan Kerja Nasional Terpadu**

Platform digital resmi yang menghubungkan tenaga kerja Indonesia dengan perusahaan
dan instansi pemerintah di seluruh nusantara.

🌐 **Live Demo:** https://razchiel.github.io/siakar/

---

## 📋 Tentang Proyek

SIAKAR Indonesia adalah prototipe frontend platform ketenagakerjaan nasional yang
dirancang dengan tampilan modern bergaya government-tech. Sistem ini memiliki dua
platform utama yang terintegrasi dalam satu ekosistem digital.

| Platform | Untuk | Akses |
|----------|-------|-------|
| **SIAKAR Karir** | Pencari Kerja / Tenaga Kerja | `/karir/` |
| **SIAKAR Rekrut** | Perusahaan & Instansi Pemerintah | `/rekrut/` |

---

## ✨ Fitur Utama

### 👤 SIAKAR Karir (Tenaga Kerja)
- Login menggunakan Email atau NIK
- Verifikasi dua langkah (simulasi OTP 6 digit)
- Pendaftaran akun 3 langkah
- Dashboard dengan rekomendasi lowongan
- Pelacakan lamaran aktif
- Insight pengembangan kompetensi & skill
- Notifikasi real-time (dropdown)

### 🏢 SIAKAR Rekrut (Perusahaan / Instansi)
- Login menggunakan NIB atau Kode Instansi
- Verifikasi kode autentikasi 12 karakter
- Pendaftaran perusahaan 3 langkah
- Dashboard rekrutmen lengkap
- Tabel lamaran masuk terbaru
- Rekomendasi kandidat dengan persentase match
- Grafik tren pelamar 7 hari
- Manajemen lowongan aktif

---

## 🗂️ Struktur Folder
```
siakar/
├── index.html              # Landing page utama
├── css/
│   └── style.css           # Design system & styling
├── js/
│   ├── auth.js             # Simulasi autentikasi & localStorage
│   └── dashboard.js        # Animasi counter, progress bar, notifikasi
├── karir/
│   ├── login.html          # Login tenaga kerja (Email/NIK + OTP)
│   ├── signup.html         # Pendaftaran tenaga kerja (3 langkah)
│   └── dashboard.html      # Dashboard tenaga kerja
└── rekrut/
    ├── login.html          # Login perusahaan (NIB/Kode Instansi)
    ├── signup.html         # Pendaftaran perusahaan (3 langkah)
    └── dashboard.html      # Dashboard rekrutmen
```

---

## 🚀 Cara Menjalankan

### Opsi A — Langsung di Browser
Buka file `index.html` langsung di browser. Tidak perlu server.

### Opsi B — Via XAMPP (Lokal)
1. Copy folder `siakar` ke `C:\xampp\htdocs\`
2. Jalankan Apache di XAMPP Control Panel
3. Buka browser dan akses `http://localhost/siakar/`

### Opsi C — GitHub Pages (Online)
Akses langsung di: https://razchiel.github.io/siakar/

---

## 🔐 Akun Demo

### Tenaga Kerja — SIAKAR Karir
| Field | Data |
|-------|------|
| Email | `budi@email.com` |
| NIK | `3275011501900001` |
| Password | `password123` |

| Field | Data |
|-------|------|
| Email | `sari@email.com` |
| NIK | `3275012802950002` |
| Password | `password123` |

### Perusahaan — SIAKAR Rekrut
| Field | Data |
|-------|------|
| NIB | `1234567890123` |
| Kode Instansi | `INST001` |
| Password | `password123` |

| Field | Data |
|-------|------|
| NIB | `9876543210987` |
| Kode Instansi | `PEMDA002` |
| Password | `password123` |

---

## 📖 Petunjuk Penggunaan

### Sebagai Tenaga Kerja
1. Buka https://razchiel.github.io/siakar/
2. Klik tombol **"Cari Pekerjaan"**
3. Klik **"Coba Akun Demo"** atau isi manual dengan data di atas
4. Klik **"Masuk ke SIAKAR Karir"**
5. Muncul modal OTP — isi 6 angka bebas, contoh `123456`
6. Klik **"Verifikasi & Masuk"** → masuk ke dashboard

### Sebagai Perusahaan
1. Buka https://razchiel.github.io/siakar/
2. Klik tombol **"Cari Kandidat"**
3. Klik **"Coba Akun Demo Perusahaan"** atau isi manual dengan data di atas
4. Klik **"Masuk ke SIAKAR Rekrut"**
5. Muncul modal kode autentikasi 12 karakter — langsung klik **"Konfirmasi & Masuk"**
6. Masuk ke dashboard rekrutmen

### Mendaftar Akun Baru
1. Di halaman login, klik **"Daftar Sekarang"** atau **"Daftarkan Perusahaan Anda"**
2. Isi formulir pendaftaran 3 langkah
3. Klik **"Buat Akun"** di langkah terakhir

---

## 🎨 Design System

| Elemen | Detail |
|--------|--------|
| Primary Color | Navy `#292E3B` `#2A385E` `#3D5494` |
| Accent Color | Gold `#C9A379` |
| Neutral Color | `#E6D6C5` `#F2F0F0` |
| Title Font | Playfair Display |
| Body Font | Lato |

---

## ⚙️ Teknologi

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

- **HTML5** — Struktur halaman
- **CSS3** — Styling & animasi (tanpa framework)
- **Vanilla JavaScript** — Interaktivitas & simulasi autentikasi
- **localStorage** — Penyimpanan sesi login sementara
- **Google Fonts** — Playfair Display & Lato

---

## 📌 Catatan

> Proyek ini adalah **prototipe frontend** untuk keperluan demonstrasi.
> Verifikasi OTP dan kode autentikasi bersifat simulasi dan tidak mengirim
> pesan nyata. Untuk implementasi produksi diperlukan backend (PHP/Node.js)
> dan database (MySQL/PostgreSQL).

---

## 📄 Lisensi

© Kementerian X Republik Indonesia — SIAKAR Indonesia v1.0