---
title: 'Cara menulis artikel di sini'
description: 'Panduan singkat menambah artikel baru ke blog portofolio ini.'
pubDate: 2026-11-26
lang: 'id'
tags: ['meta', 'astro']
draft: true
---

Artikel ini adalah contoh sekaligus pengingat: setiap tulisan di blog ini adalah satu file
Markdown biasa. Tidak ada database, tidak ada panel admin — cukup tambah file, lalu build.

## Membuat artikel baru

1. Buat file baru di `src/content/blog/`, misalnya `belajar-astro.md`.
2. Isi bagian atas file (frontmatter) dengan judul, deskripsi, tanggal, dan tag.
3. Tulis isi artikel dengan Markdown seperti biasa.
4. Jalankan `bun run build` untuk memastikan tidak ada error.

## Format frontmatter

```yaml
---
title: 'Judul artikel'
description: 'Satu kalimat yang muncul di daftar blog.'
pubDate: 2026-11-26
tags: ['astro', 'catatan']
draft: false
---
```

Kalau `draft: true`, artikel hanya terlihat saat `bun run dev` dan tidak ikut ter-build
untuk situs yang sudah online. Jadi aman untuk menyimpan tulisan setengah jadi.

## Markdown yang didukung

- **Tebal**, *miring*, `kode inline`
- Daftar berurutan dan tidak berurutan
- Tautan: [dokumentasi Astro](https://docs.astro.build)
- Kutipan:

> Tulis dulu, rapikan kemudian. Satu paragraf sehari tetap lebih baik daripada nol.

Blok kode juga bekerja:

```js
const pesan = 'halo dari blog';
console.log(pesan);
```

Nama file menentukan URL: `src/content/blog/belajar-astro.md` menjadi
`/blog/belajar-astro/`. Selamat menulis.
