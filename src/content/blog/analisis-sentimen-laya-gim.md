---
title: 'LaYA: model keputusan untuk analisis sentimen ulasan gim'
description: 'Evaluasi tujuh model, 13 gim, dan 7.079 ulasan uji untuk analisis sentimen ulasan gim.'
dek: 'Evaluasi model LaYA pada sentimen ulasan gim lintas platform'
pubDate: 2026-12-12
tags: ['nlp', 'machine-learning', 'sentimen', 'model-keputusan', 'bert']
lang: 'id'
draft: false
---

Uji eksternal untuk analisis sentimen ulasan gim menunjukkan satu pola: model besar tidak otomatis lebih akurat. Kami membandingkan tujuh model pada 13 judul gim dan 7.079 ulasan uji, lalu menguji hipotesis bahwa model keputusan System One, seperti LaYA, unggul pada akurasi.

## PENDAHULUAN

Ulasan gim adalah teks pendek yang kaya kosakata: bahasa resmi, slang, meme, dan istilah teknis berimpit. Makna ulasan sering bergantung pada konteks budaya komunitas, dan platform Steam maupun PlayStation Store memakai mekanisme berbeda untuk merekomendasikan produk. Model yang dilatih pada satu platform belum tentu bekerja pada platform lain. Karena itu, kami memakai protokol uji eksternal yang sama untuk semua model: data uji tidak dipakai saat pelatihan, dan metrik utama adalah Macro-F1 rata-rata lintas 13 gim.

## DESAIN LAYA

LaYA adalah model keputusan non-autoregresif. Arsitekturnya memakai encoder ModernBERT-large dengan 394,8 jt parameter, lalu menambahkan decision head dua lapis dengan 26,5 jt parameter. Total LaYA 421 jt parameter. LaYA menerima teks ulasan dan pertanyaan bertipe, lalu mengembalikan keputusan bertipe beserta probabilitas dalam satu lintasan maju. Tidak ada decoder dan tidak ada generasi token.

Bobot LaYA tersedia di Hugging Face: https://huggingface.co/keinan21/laya-game-sentiment-weights (4,13 GB, 30 berkas). Kode sumber di https://github.com/keinan21/laya-game-sentiment.

## DATA DAN PROTOKOL

Data uji berisi 7.079 ulasan dari 13 gim yang tidak dipakai saat pelatihan. Dua belas gim Steam dan satu gim, GTA VI, dari PlayStation Store. Tujuh model dibandingkan: LaYA, DeBERTa-v3, RoBERTa-large, RoBERTa-base, DistilRoBERTa, DistilBERT, dan TF-IDF + regresi logistik.

<p class="table-label">Tabel 1: Rata-rata Macro-F1 pada 13 gim</p>

| Model | Param (jt) | Macro-F1 |
|---|---|---|
| RoBERTa-large | 355 | 0,9376 |
| DeBERTa-v3 | 184 | 0,9369 |
| LaYA | 421 | 0,9282 |
| RoBERTa-base | 125 | 0,9246 |
| DistilRoBERTa | 82 | 0,9134 |
| DistilBERT | 66 | 0,8986 |
| TF-IDF + LogReg | tanpa parameter | 0,8621 |

LaYA berada di peringkat ketiga dari tujuh model.

## HASIL UTAMA

LaYA mencapai rata-rata Macro-F1 0,9282, di bawah RoBERTa-large (0,9376) dan DeBERTa-v3 (0,9369). Uji Friedman pada 13 blok gim menghasilkan χ² = 58,07; p < 0,001; Kendall's W = 0,744. Uji Holm untuk LaYA versus RoBERTa-large memberi p = 0,074, sehingga perbedaan itu tidak signifikan. Bootstrap DeBERTa-v3 versus LaYA: selisih +0,009, P(DeBERTa > LaYA) = 0,992. Hipotesis bahwa model keputusan System One unggul pada akurasi tidak didukung. LaYA menang pada 2 dari 13 gim dan mencatat rasio efisiensi per 100 jt sebesar 0,220, lebih rendah daripada model transformer lain.

## IMPLIKASI PRATIS

DeBERTa-v3 memberi akurasi setara dengan RoBERTa-large secara statistik, dengan 184 jt parameter. DistilRoBERTa memberi kompromi terkuat antara ukuran dan akurasi: 0,9134 dengan 82 jt. LaYA masuk akal bila yang dibutuhkan adalah antarmuka keputusan seragam dalam satu lintasan, bukan bila yang dioptimalkan adalah Macro-F1 per parameter. TF-IDF + regresi logistik adalah baseline murah untuk filter awal. Penelitian ini tidak mengukur latensi dan biaya, sehingga klaim efisiensi kategori System One belum terukur.

## KESIMPULAN

Uji ini tidak mendukung hipotesis bahwa model keputusan System One unggul pada akurasi. LaYA berada di peringkat ketiga dengan rata-rata Macro-F1 0,9282. Pilihan model sebaiknya didasarkan pada tujuan: akurasi dengan ukuran kecil, kompromi antara ukuran dan akurasi, atau satu lintasan untuk keputusan bertipe. Bobot LaYA tersedia di Hugging Face, kodenya di GitHub, dan artikel ini ada di portofolio.

- LinkedIn: https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/
- Instagram: https://www.instagram.com/@keinan_2117/
