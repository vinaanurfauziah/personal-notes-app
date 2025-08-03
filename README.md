# 📒 Personal Notes App

Aplikasi Catatan Pribadi berbasis Web menggunakan **React** dan **RESTful API** dari Dicoding. Aplikasi ini memungkinkan pengguna untuk membuat, melihat, mengarsipkan, dan menghapus catatan secara aman setelah melakukan autentikasi. Tersedia fitur tema gelap/terang serta dukungan multi-bahasa (opsional).

## 🔗 Live Demo
👉 [Coba Aplikasinya di Sini](https://personal-notes-app-lime.vercel.app/)

---

## 🚀 Fitur Utama

### ✅ 1. RESTful API
Menggunakan API dari [Dicoding Notes API](https://notes-api.dicoding.dev/v1) untuk:
- Registrasi dan login pengguna
- Mendapatkan daftar catatan
- Menampilkan detail catatan
- Menambah dan menghapus catatan
- Mengarsipkan dan membatalkan arsip catatan (opsional)

### ✅ 2. Registrasi dan Autentikasi
- Halaman khusus untuk **registrasi** pengguna (nama, email, password)
- Halaman **login** dengan email dan password
- **Token disimpan di localStorage**
- State pengguna tersimpan dan dikenali sepanjang sesi
- Tombol **Logout** tersedia untuk keluar dari aplikasi

### ✅ 3. Proteksi Fitur Catatan
- Hanya pengguna yang sudah login dapat mengakses halaman catatan
- Otentikasi dicek sebelum menampilkan catatan pengguna
- Pengguna yang belum login hanya dapat melihat halaman login/registrasi

### ✅ 4. Ubah Tema (Dark/Light Mode)
- Tersedia tombol untuk mengubah tema terang ↔ gelap
- Menggunakan **React Context** untuk pengelolaan tema
- Perubahan disimpan di **localStorage**

### ✅ 5. React Hooks
- Menggunakan **React Hooks** (`useState`, `useEffect`, dll) dalam berbagai komponen seperti:
  - Registrasi
  - Login
  - Pengelolaan catatan

### ✅ 6. Fitur Dasar Catatan
- Halaman daftar catatan
- Halaman detail catatan
- Tambah catatan baru
- Hapus catatan

---

## 🌟 Fitur Opsional

### 🌀 Indikator Loading
- Menampilkan animasi atau teks loading ketika data sedang diambil dari API

### 🌐 Ubah Bahasa
- Tombol untuk mengganti bahasa aplikasi (Indonesia ↔ Inggris)
- Menggunakan **React Context**
- Bahasa pilihan disimpan di **localStorage**

---

## 📦 Teknologi & Tools
- React
- React Router DOM
- Tailwind CSS *(opsional)*
- RESTful API
- Context API
- LocalStorage

---

## 📋 Cara Menjalankan Aplikasi di Lokal
1. Clone repositori ini:
   ```bash
   git clone https://github.com/vinaanurfauziah/personal-notes-app.git
   cd personal-notes-app
2. Install dependency:
   ```bash
   npm i
4. Jalankan aplikasi:
   ```bash
   npm run dev
