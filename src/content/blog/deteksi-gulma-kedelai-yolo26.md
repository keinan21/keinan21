---
title: 'Deteksi gulma dan kedelai dengan YOLO26 pada citra UAV'
description: 'Dataset citra UAV Soybean 2021 Almalybak: tiling 640x640 dengan overlap 20%, pelatihan YOLO26n, mAP50 0,605, dan perbandingan YOLO26s.'
dek: 'Laporan tugas Kecerdasan Buatan, 2026'
pubDate: 2026-12-12
tags: ['yolo26', 'deteksi-objek', 'tiling', 'kedelai', 'gulma']
lang: 'id'
draft: false
---

Kami menerapkan model deteksi objek YOLO26 pada citra udara UAV untuk membedakan tanaman kedelai (Glycine max) dan gulma. Dataset yang dipakai ialah Soybean 2021 Almalybak. Seluruh dataset memakai 248 citra lengkap berlabel dari 252 citra yang memiliki berkas label; empat citra tidak ikut karena berada di zona buffer atau duplikat. Citra beresolusi 4000 × 2250 piksel, dengan total 33.299 kotak anotasi pada tiga tanggal pengambilan (19 Mei, 9 Juni, dan 23 Juni 2021).

Objek pada citra ini kecil. Median sisi kotak hanya 12,7 piksel, dan 67% kotak berada di bawah ambang 16 piksel. Tanpa pemotongan, sebagian besar objek terlalu kecil untuk dikenali.

## KEPUTUSAN PRAPROSES

Kebijakan yang dipilih:

- Split per tanggal secara blok berurutan, bukan acak per gambar. Citra uji berasal dari bagian penerbangan yang tidak muncul di data latih, sehingga skor uji lebih jujur.
- Tiling 640 × 640 pada resolusi asli dengan overlap 20%. Hasilnya 8.578 tile: 6.844 tile latih, 838 tile validasi, dan 896 tile uji.
- Penghapusan tiga kelas: Bed, Chenopodium album, dan Apera spica-venti. Setelah remap, data.yaml memuat 9 kelas.

Komposisi kelas tidak seimbang. Glycine max punya 10.859 kotak (32,6%), sementara beberapa gulma berjumlah puluhan kotak.

## PELATIHAN YOLO26N

Model utama adalah YOLO26n, pretrained COCO, melalui pustaka Ultralytics. Konfigurasi: Adam, learning rate awal 0,001, batch 16, total 50 epoch, imgsz 640, dan checkpoint setiap 10 epoch. Pelatihan memakai GPU tunggal di lingkungan Kaggle. 50 epoch selesai dalam 3.718 detik (sekitar 62 menit), atau 74 detik per epoch. Ultralytics menyimpan bobot yang dipilih berdasarkan mAP50-95, bukan epoch terakhir.

## HASIL EVALUASI

Evaluasi utama memakai bobot best.pt pada split uji tile: 896 tile dari 25 citra uji, dengan total 7.704 objek ground truth. Kelas Abutilon theophrastia tidak punya objek pada data uji, sehingga makro dihitung atas 8 kelas terukur.

Model mencapai mAP50 makro 0,605; mAP50 weighted 0,703; mAP50-95 makro 0,304; mAP50-95 weighted 0,350; presisi 0,648 (weighted 0,731); recall 0,571 (weighted 0,642).

Pada skala 0 sampai 1, nilai 0,605 bukan 60,5% objek yang benar. Makro memberi bobot sama pada setiap kelas, sedangkan weighted mengikuti jumlah instans. Karena kelas kedelai berjumlah besar, nilai weighted lebih tinggi.

Per kelas, Glycine max unggul dengan AP50 0,959 dan 94,1% objek tertangkap pada IoU ≥ 0,5. Convolvulus arvensis lemah dengan AP50 0,151 dan 10,8% objek tertangkap.

Kualitas lokalisasi rata-rata IoU objek yang tertangkap 0,768; 61,2% objek ground truth tertangkap. Masalah utama model adalah kelengkapan, bukan ketepatan posisi kotak.

## PERBANDINGAN YOLO26N DAN YOLO26S

YOLO26s sebagai pembanding dilatih 100 epoch pada GPU RTX 3060, dengan pipeline data yang dibangun ulang: tile overlap 30%, proporsi latar berbeda, dan kelas Abutilon theophrastia dihapus. Waktu total 4,7 kali lebih lama: 17.569 detik melawan 3.718 detik, dan 176 s per epoch melawan 74 s per epoch. Pada split masing-masing, mAP50 makro YOLO26s 0,505 dan mAP50-95 0,236, lebih rendah daripada YOLO26n. Pada data validasi, kinerja keduanya hampir setara: mAP50 0,579 berbanding 0,567.

Karena split uji kedua eksperimen berbeda, hasil ini bersifat indikatif. Untuk memastikan, kedua model dijalankan pada test set yang sama: 896 tile, 8 kelas. Hasilnya mAP50 makro 0,517 (YOLO26n) berbanding 0,505 (YOLO26s), dan mAP50-95 0,267 berbanding 0,266. Jaraknya menyempit drastis. Temuan ini mengonfirmasi bahwa sebagian besar perbedaan berasal dari perbedaan split dan pipeline data, bukan kapasitas model semata.

## SIMULASI PADA CITRA DAN VIDEO

Model dilatih pada tile, sehingga citra uji berukuran 4000 × 2250 diproses dengan sliding window 640 piksel (overlap 20%), lalu semua kotak digabung dan disaring dengan NMS per kelas. Enam citra uji dari split uji divisualisasikan.

Video simulasi dibuat dengan jendela 1280 × 720 digeser 12 piksel per frame atas dua citra uji, pada 25 fps: 454 frame atau sekitar 18 detik. Ini simulasi, bukan rekaman terbang drone.

## YANG KAMI PELAJARI

- Pemotongan citra diperlukan karena objek terlalu kecil pada imgsz 640.
- Pembagian data per tanggal menghindari kebocuran data.
- Evaluasi pada tingkat tile tidak identik dengan evaluasi pada citra penuh.
- Kelas yang jarang muncul menjadi kelemahan utama.
- Perbandingan model perlu test set yang sama.

## TEMUKAN SAYA DI LINKEDIN DAN INSTAGRAM!

- https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/
- https://www.instagram.com/keinan_2117/
- https://github.com/keinan21/yolo26-deteksi-gulma-kedelai
