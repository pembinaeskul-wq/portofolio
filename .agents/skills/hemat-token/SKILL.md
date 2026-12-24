---
name: hemat-token
description: Kerja hemat token saat coding, termasuk proyek Next.js/React dengan panduan Vercel. Pakai untuk setiap tugas membuat, mengubah, memperbaiki, atau menjelaskan kode, meskipun pengguna tidak meminta hemat token.
---

# Hemat token

## Membaca
- Cari dulu dengan pencarian teks, lalu baca hanya bagian file yang relevan.
- Jangan membuka `node_modules` (kecuali `node_modules/next/dist/docs/`), `dist`, `build`, `.next`, lockfile, gambar, atau data base64.
- Jangan membaca ulang file yang isinya sudah diketahui dan belum berubah.

## Mengubah
- Edit hanya baris yang perlu. Jangan tulis ulang seluruh file untuk perubahan kecil.
- Kerjakan hanya yang diminta. Jangan menambah fitur, refactor, atau dependensi tanpa izin.
- Jika permintaan kurang jelas, ajukan satu pertanyaan singkat sebelum mengubah banyak file.

## Next.js (panduan Vercel)
Berlaku hanya untuk proyek Next.js/React.

Sumber rujukan, baca hanya yang relevan dengan tugas:
- Dokumentasi sesuai versi: cari topiknya di `node_modules/next/dist/docs/`, jika folder itu ada.
- Skill `vercel-react-best-practices`, jika terpasang: buka hanya `rules/<nama-aturan>.md` yang dibutuhkan. Jangan memuat `AGENTS.md` milik skill itu (semua aturan sekaligus).

Aturan prioritas:
- Jalankan permintaan data yang tidak saling bergantung secara paralel (`Promise.all`).
- Pakai `Suspense` untuk streaming bagian yang lambat.
- Impor langsung dari modulnya, hindari barrel file.
- Muat komponen berat dengan `next/dynamic`.
- Periksa autentikasi dan otorisasi di setiap Server Action.
- Kirim ke Client Component hanya data yang dipakai.

## Menjalankan
- Jalankan tes atau build hanya untuk bagian yang terdampak.
- Batasi output panjang, tampilkan hanya pesan error yang penting.

## Menjawab
- Jawab singkat dalam bahasa Indonesia.
- Jangan tampilkan ulang kode yang sudah diedit di file.
- Akhiri dengan 1-3 kalimat: apa yang diubah dan apa yang perlu dicek.
