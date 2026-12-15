# Website Undangan Pernikahan Digital (Responsive & SaaS-Ready)

Website undangan pernikahan digital modern yang dibangun dengan **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan siap terhubung ke **Supabase Realtime** untuk RSVP & Buku Tamu.

## Fitur Utama

- **Dynamic Guest Name via URL (`?to=Nama%20Tamu`)**:
  Buka `/?to=Karsoe%20Dev` untuk menampilkan nama tamu secara personal di Cover Undangan, Hero Section, Desktop Split-Screen Panel, dan otomatis mengisi kolom nama pada form RSVP.
- **Responsive Multi-Device Layout**:
  - **Mobile & Tablet**: Pengalaman undangan vertikal layar penuh dengan Cover Curtain dan Floating Bottom Navigation Bar.
  - **Desktop**: Tata letak **Split-Screen Editorial** (panel kiri sticky full-bleed photography + panel kanan scrollable interaktif).
- **Animasi Halus (Framer Motion)**: Transisi buka sampul (curtain lift), reveal saat scroll (`whileInView`), Ken Burns slow-zoom, dan lightbox galeri.
- **Musik Latar Otomatis**: Otomatis menyala saat tombol **"Buka Undangan"** diklik dengan tombol play/pause melayang. Mendukung file MP3 kustom di `public/audio/wedding-music.mp3` dan memiliki Web Audio ambient piano fallback bawaan.
- **Save The Date & Live Countdown**: Hitung mundur real-time + tombol tambah ke **Google Calendar** & unduh file kalender (`.ics`).
- **Acara, Rundown, Dress Code & Google Maps**: Kartu Akad & Resepsi, timeline jadwal acara, palet warna Dress Code, serta peta interaktif.
- **Amplop Digital (Wedding Gift)**: Tab Transfer Bank (1-klik salin nomor rekening), E-Wallet, dan Alamat Pengiriman Kado Fisik.
- **RSVP & Buku Tamu Real-Time**: Otomatis sinkron via **Supabase Realtime** jika `.env.local` diisi, dan otomatis menggunakan **localStorage fallback** jika dijalankan tanpa konfigurasi backend.
- **Generator Link Tamu (`/generator`)**: Alat untuk membuat link tamu massal (`/?to=...`) beserta template pesan WhatsApp siap kirim.

## Cara Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka di browser:
- Undangan personal: `http://localhost:3000/?to=Karsoe%20Dev`
- Generator Link Tamu: `http://localhost:3000/generator`

## Kustomisasi Konten

Semua teks, nama mempelai, jadwal acara, alamat, galeri foto, kisah cinta, dan nomor rekening terpusat di:
- `src/data/wedding.ts`

Ganti foto di folder `public/images/` atau tambahkan musik MP3 pilihan Anda di `public/audio/wedding-music.mp3`.

## Menghubungkan Supabase (Opsional - Real-Time Cloud Database)

1. Buat proyek gratis di [Supabase](https://supabase.com/).
2. Jalankan SQL dari file `supabase/schema.sql` di **SQL Editor** Supabase.
3. Salin `.env.example` menjadi `.env.local` dan isi kredensial proyek Anda:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
   `SUPABASE_SERVICE_ROLE_KEY` hanya dipakai server (route `/api/wishes`). Jangan beri prefiks `NEXT_PUBLIC_`. Di Vercel/Netlify, set ketiga variabel ini di dashboard, bukan di repo.

## Deploy ke Vercel / Netlify

- **Vercel**: Push ke GitHub lalu import repository di [vercel.com](https://vercel.com/).
- **Netlify**: Konfigurasi `netlify.toml` sudah disertakan—cukup hubungkan repository GitHub di [netlify.com](https://www.netlify.com/).
