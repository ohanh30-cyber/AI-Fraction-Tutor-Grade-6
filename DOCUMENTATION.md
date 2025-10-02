# Dokumentasi Teknis - AI Tutor Pecahan

Dokumen ini memberikan gambaran teknis tentang arsitektur sistem dan fungsionalitas offline dari aplikasi AI Tutor.

## 1. Arsitektur Sistem

Aplikasi ini dirancang sebagai **Single Page Application (SPA)** yang berjalan sepenuhnya di sisi klien (browser). Arsitektur ini memaksimalkan interaktivitas dan mengurangi ketergantungan pada server untuk logika UI.

### Diagram Konseptual (Model C4 - Level 1 & 2)

#### Level 1: Konteks Sistem

```
[Pengguna (Siswa/Guru)] <--> [Aplikasi Web AI Tutor] <--> [Google Gemini API]
                                    ^
                                    |
                                    v
                               [TensorFlow.js CDN]
```

- **Pengguna**: Siswa kelas 6 SD atau Guru yang mengakses aplikasi melalui browser di berbagai perangkat (PC, Tablet, HP).
- **Aplikasi Web AI Tutor**: SPA berbasis React + TypeScript yang menjadi pusat interaksi. Aplikasi ini bertanggung jawab atas:
    - Tampilan antarmuka (UI/UX) yang ramah anak.
    - Logika pengerjaan soal langkah-demi-langkah.
    - Pengambilan dan pemrosesan stream webcam.
    - Analisis ekspresi wajah secara real-time.
    - Orkestrasi komunikasi dengan layanan eksternal.
- **Google Gemini API**: Layanan AI eksternal yang digunakan untuk menghasilkan respons tutor yang kontekstual, empatik, dan mendidik berdasarkan input dari siswa.
- **TensorFlow.js CDN**: Menyediakan model *pre-trained* untuk deteksi wajah dan analisis ekspresi, yang diunduh dan dijalankan langsung di browser pengguna.

#### Level 2: Kontainer (Komponen Utama Aplikasi)

```
Aplikasi Web AI Tutor (Browser)
+-------------------------------------------------------------+
|                                                             |
| [UI Components (React)] <--- Manages State ---> [State Mgmt (Hooks)] |
|   - Tampilan Soal                                           |
|   - Feed Tutor                                              |
|   - Progress Bar                                            |
|   - Dashboard Guru                                          |
|                                                             |
|           ^                                                 |
|           | Interacts with                                  |
|           v                                                 |
|                                                             |
| [Service Layer]                                             |
|   - geminiService.ts (Komunikasi ke Gemini API)             |
|   - Emotion Detection (di dalam `CameraPreview.tsx`)        |
|                                                             |
|           ^                                                 |
|           | Uses                                            |
|           v                                                 |
|                                                             |
| [PWA Service Worker] (Menangani Caching & Offline)          |
|                                                             |
+-------------------------------------------------------------+
```

- **UI Components**: Kumpulan komponen React yang dapat digunakan kembali dan bertanggung jawab untuk merender antarmuka. Dibangun dengan Tailwind CSS untuk responsivitas.
- **State Management**: Menggunakan React Hooks (`useState`, `useEffect`, `useCallback`, `useRef`) untuk mengelola seluruh state aplikasi secara lokal, termasuk progres siswa, pesan, dan emosi yang terdeteksi.
- **Service Layer**: Abstraksi untuk logika bisnis dan komunikasi eksternal.
    - `geminiService.ts`: Mengelola semua panggilan HTTP ke Gemini API, termasuk pembuatan prompt yang kompleks untuk memastikan perilaku tutor yang diinginkan.
    - `Emotion Detection` (di dalam `CameraPreview.tsx`): Mengelola siklus hidup webcam, memuat model TensorFlow.js, dan menjalankan loop inferensi. Komponen ini menghasilkan objek detail berisi skor kepercayaan untuk berbagai emosi (misalnya, `happy`, `sad`, `neutral`). Objek ini kemudian diteruskan ke komponen `App` utama, yang menafsirkan data mentah ini untuk mendapatkan status emosional siswa yang dapat ditindaklanjuti (misalnya, `Confident`, `Frustrated`).
- **PWA Service Worker**: Skrip yang berjalan di latar belakang untuk mencegat permintaan jaringan, melakukan caching aset statis, dan memungkinkan aplikasi berfungsi saat offline.

---

## 2. Fitur Interaktivitas

### Umpan Balik Audio (Audio Feedback)
Aplikasi ini menggunakan umpan balik audio yang halus untuk meningkatkan pengalaman belajar:
- **Jawaban Benar**: Suara notifikasi positif yang ceria.
- **Jawaban Salah**: Suara notifikasi yang lembut dan memberi semangat.
- **Pesan Motivasi AI**: Suara notifikasi khusus saat AI memberikan petunjuk berdasarkan deteksi emosi.

Fitur ini dapat dimatikan sepenuhnya melalui tombol mute (🔊/🔇) di header. Preferensi pengguna (mute/unmute) akan disimpan di Local Storage untuk sesi berikutnya.

### Kontrol Navigasi Soal
Pengguna dapat dengan bebas berpindah antar soal menggunakan tombol **"< Kembali"** dan **"Lanjut >"** yang tersedia di header. Ini memungkinkan siswa untuk meninjau soal sebelumnya atau melompat ke soal berikutnya tanpa harus menyelesaikan soal saat ini, memberikan fleksibilitas lebih dalam proses belajar.

---

## 3. Penjelasan Fungsi Offline

Kemampuan offline adalah fitur kunci untuk memastikan aksesibilitas belajar. Berikut adalah detail teknis implementasinya:

### Data yang Disimpan di Perangkat (Cache)

Service Worker (`service-worker.js`) menggunakan **Cache Storage API** untuk menyimpan aset-aset berikut secara lokal setelah kunjungan pertama:

1.  **Aset Aplikasi Inti**:
    - `index.html` (kerangka utama)
    - Bundel JavaScript (termasuk React, semua komponen, `constants.ts`, dan `types.ts`)
    - `manifest.json` (untuk fungsionalitas PWA "Add to Home Screen")
2.  **Konten Statis**:
    - Kumpulan soal dan langkah-langkahnya (`PROBLEMS` dari `constants.ts`) disimpan sebagai bagian dari bundel JavaScript, sehingga selalu tersedia offline.
    - Gambar avatar dan ikon lainnya jika disimpan secara lokal (saat ini menggunakan URL eksternal yang juga bisa di-cache).
3.  **Aset dari CDN**:
    - Library pihak ketiga seperti Tailwind CSS, TensorFlow.js, dan model face-api.js akan di-cache oleh browser setelah diunduh pertama kali, meskipun kontrol Service Worker atas cache CDN ini lebih terbatas.

### Mekanisme Sinkronisasi

Aplikasi ini beroperasi dengan strategi **offline-first**.

- **Saat Online**:
    - Aplikasi berfungsi penuh. Panggilan ke Gemini API untuk umpan balik tutor berjalan normal.
    - Service Worker akan mengunduh dan menyimpan versi terbaru dari aset aplikasi di cache.
- **Saat Offline**:
    - Service Worker akan menyajikan semua aset yang telah di-cache (HTML, JS, soal) sehingga aplikasi dapat dimuat dan dioperasikan.
    - Pengguna dapat melanjutkan mengerjakan soal yang sudah ada di perangkat.
    - **Interaksi dengan Gemini API akan gagal.** Aplikasi menangani ini dengan memberikan umpan balik *fallback* yang lebih sederhana dan non-AI (misalnya, hanya memeriksa benar/salah berdasarkan `expectedAnswer` dan memberikan pesan motivasi generik dari `constants.ts`).
    - **Analisis Wajah**: Model TensorFlow.js yang telah di-cache dapat tetap berjalan, sehingga deteksi emosi dasar masih berfungsi offline. Namun, respons AI berdasarkan emosi ini tidak akan terjadi karena tidak ada koneksi ke Gemini.

### Batasan Fitur Offline

- **Umpan Balik AI Terbatas**: Fitur utama, yaitu bimbingan cerdas dari Gemini, tidak tersedia saat offline. Pengguna hanya akan mendapatkan validasi jawaban sederhana.
- **Sinkronisasi Progres**: Progres siswa (soal saat ini, riwayat percakapan, tingkat kemajuan, dan kepercayaan diri) secara otomatis disimpan di **Local Storage** browser. Hal ini memungkinkan siswa untuk menutup tab atau browser dan melanjutkan sesi belajar mereka tepat di tempat mereka meninggalkannya, bahkan saat offline. Saat aplikasi dimuat, ia akan memeriksa data yang tersimpan dan memulihkan sesi sebelumnya.
- **Dashboard Guru**: Data di dashboard guru adalah data tiruan (`mock`). Dalam aplikasi nyata, data ini akan diambil dari server dan tidak akan tersedia atau tidak akan ter-update saat offline.