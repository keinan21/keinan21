---
title: 'Tandon air dua level tanpa IC: histeresis dari kontak relay'
description: 'Pompa tandon yang menyala saat kosong dan mati saat penuh, dibangun hanya dari transistor, dioda, kapasitor, dan dua relay. Tanpa satu pun IC.'
dek: 'Tugas Besar Praktikum Elektronika Dasar, 2026'
pubDate: 2026-12-05
tags: ['elektronika-dasar', 'relay', 'tinkercad']
lang: 'id'
draft: false
---

Pompa air di rumah biasanya dinyalakan dan dimatikan dengan saklar. Dua kesalahan yang sering terjadi: pompa lupa dimatikan sampai tandon meluap, atau pompa lupa dinyalakan sampai air habis. Saklar otomatis satu level mencoba menyelesaikan masalah itu, tetapi menimbulkan masalah baru.

Ketika permukaan air berada tepat di ambang sensor, riak kecil membuat sensor basah dan kering bergantian. Pompa ikut menyala dan mati berulang kali. Kontak relay cepat aus, dan motor pompa menerima siklus yang tidak dirancang untuknya.

Solusi yang kami pakai: dua sensor dan satu memori. Pompa menyala saat tandon kosong, terus mengisi sampai penuh, lalu mati. Pompa baru menyala lagi setelah air turun melewati sensor bawah. Perilaku ini disebut histeresis: ambang nyala dan ambang mati dibuat berbeda.

Alur perancangannya sederhana: aturan kerja, diagram keadaan, persamaan logika, rangkaian, perhitungan, lalu pengujian.

## Satu sensor tidak cukup

Satu sensor hanya bisa memberi satu jawaban: air berada di atas atau di bawah sensor. Jawaban itu tidak cukup untuk memutuskan apakah pompa harus hidup. Saat air tepat di ambang, sensor yang sama bisa berarti "terus mengisi" atau "tetap menunggu", tergantung apa yang dilakukan pompa sebelumnya.

| Sensor | Pompa sebelumnya | Keputusan yang benar |
| --- | --- | --- |
| basah | sedang mengisi | pompa tetap hidup |
| basah | sedang menunggu | pompa tetap mati |

Tanpa ingatan tentang keadaan sebelumnya, rangkaian akan memilih satu keputusan untuk dua situasi yang berbeda. Salah satu situasi pasti salah.

## Dua sensor dan lima aturan

Kami memasang sensor B di bawah dan sensor A di atas. Nilai 1 berarti sensor basah, nilai 0 berarti kering. Kombinasi keduanya kami tulis BA, dengan B sebagai bit pertama dan A sebagai bit kedua. Lima aturan kerjanya:

| Langkah | Kondisi tandon | B | A | Pompa |
| --- | --- | --- | --- | --- |
| 1 | Kosong | 0 | 0 | hidup |
| 2 | Air melewati B | 1 | 0 | tetap hidup |
| 3 | Penuh | 1 | 1 | mati |
| 4 | Air turun melewati A | 1 | 0 | tetap mati |
| 5 | Kosong lagi | 0 | 0 | hidup lagi |

Baris 2 dan 4 punya nilai sensor yang sama: B basah, A kering. Pompanya berbeda. Di baris 2 pompa sedang mengisi, di baris 4 pompa sudah selesai dan sedang menunggu. Rangkaian harus menyimpan perbedaan itu.

## Langkah 1: gambar keadaan pompa

Kami mulai dari empat keadaan: kosong, terisi setengah, penuh, dan turun ke setengah. Gambar perpindahan keadaan seperti ini disebut diagram keadaan, atau FSM (finite state machine). Empat keadaan terlihat berlebihan, dan memang begitu. Keadaan kosong dan terisi setengah selalu memberi keluaran yang sama. Untuk setiap masukan yang mungkin, keduanya juga menuju keadaan yang sama. Keduanya bisa digabung menjadi HIDUP. Keadaan penuh dan turun ke setengah juga bisa digabung menjadi MATI.

<figure>
  <img src="/images/blog/eldas-fsm-4state.webp" alt="Diagram keadaan dengan empat keadaan A, B, C, dan D serta keluaran z; keadaan A dan B berarti pompa hidup, keadaan C dan D berarti pompa mati." width="1344" height="756" loading="lazy" />
  <figcaption>Diagram keadaan awal dengan empat keadaan. A dan B menyalakan pompa, C dan D mematikannya. Setelah diperiksa, A setara dengan B, dan C setara dengan D.</figcaption>
</figure>

Setelah digabung, tersisa dua keadaan: HIDUP dan MATI. Di gambar, keduanya masih diberi label ON dan OFF. Satu variabel y sudah cukup untuk menyimpannya, dengan y = 0 untuk HIDUP dan y = 1 untuk MATI.

<figure>
  <img src="/images/blog/eldas-fsm-2state.webp" alt="Diagram keadaan hasil reduksi: keadaan ON dengan y = 0 dan z = 1, keadaan OFF dengan y = 1 dan z = 0; perpindahan hanya saat BA = 11 atau BA = 00." width="1344" height="582" loading="lazy" />
  <figcaption>Diagram keadaan hasil reduksi. Pompa hanya berpindah saat tandon penuh (BA = 11) atau kosong (BA = 00). Riak air di antara kedua sensor tidak mengubah keadaannya.</figcaption>
</figure>

<p class="table-label">Tabel 1: Transisi dua keadaan</p>

| Keadaan sekarang | BA = 00 | BA = 01 | BA = 10 | BA = 11 | Pompa |
| --- | --- | --- | --- | --- | --- |
| HIDUP (y = 0) | HIDUP | d | HIDUP | MATI | hidup |
| MATI (y = 1) | HIDUP | d | MATI | MATI | mati |

BA = 01 berarti A basah tetapi B kering. Air tidak bisa menyentuh sensor atas tanpa lebih dulu melewati sensor bawah, jadi kondisi ini mustahil di tandon sungguhan. Kami menandainya d (don't care, nilainya tidak dipakai).

Tabel itu bisa dibaca sebagai dua aturan. Dari HIDUP, pompa hanya pindah ke MATI saat tandon penuh (BA = 11). Dari MATI, pompa hanya pindah ke HIDUP saat tandon kosong (BA = 00). Di luar dua kondisi itu, pompa bertahan di keadaannya.

## Langkah 2: ubah tabel menjadi persamaan

Tabel transisi cukup untuk mengisi K-map (Karnaugh map), tabel bantu untuk menyederhanakan persamaan logika. Baris berisi keadaan y, kolom berisi masukan BA.

<p class="table-label">Tabel 2: K-map untuk keadaan berikutnya Y</p>

| y \ BA | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | 0 | d | 1 | 0 |
| 1 | 0 | d | 1 | 1 |

Ada dua kelompok angka 1 yang bisa dilingkari: kolom 11, dan pasangan y = 1 pada kolom 10 dan 11. Dalam persamaan berikut, titik berarti AND, tanda + berarti OR, dan tanda aksen (') berarti NOT. Hasilnya:

```text
Y = B·A + y·B
  = B·(A + y)

z = y'
```

Suku B·A berarti tandon penuh, apa pun keadaan sebelumnya, sehingga pompa harus mati. Suku y·B berarti kalau pompa sudah mati dan B masih basah, pompa tetap mati. Keluaran z = y' berarti pompa hidup saat y = 0.

Persamaan ini sempat salah di catatan awal kami. Bentuk pertama yang ditulis adalah Y = y + BA. Kesalahannya kecil di atas kertas, tetapi membuat pompa tidak pernah kembali menyala setelah tandon kosong.

```text
Pada y = 1 dan BA = 00:
Y = y + BA = 1 + 00 = 1   (salah, seharusnya 0)

Bentuk yang benar:
Y = B·(A + y)
```

<figure>
  <img src="/images/blog/eldas-catatan-fsm.webp" alt="Catatan tangan penurunan diagram keadaan: diagram empat keadaan, tabel transisi, K-map, dan persamaan; tampak persamaan Y = y + BA yang kemudian dikoreksi." width="1568" height="742" loading="lazy" />
  <figcaption>Catatan tangan saat menurunkan diagram keadaan. Persamaan Y = y + BA di bagian kanan adalah bentuk yang kemudian dikoreksi.</figcaption>
</figure>

## Langkah 3: ubah persamaan menjadi memori

Persamaan Y masih berupa logika. Untuk menjadi rangkaian, kami ubah ke bentuk keluaran Q, yaitu sinyal yang menyalakan pompa. Karena Q adalah kebalikan y, persamaannya menjadi:

```text
Q = z = y'
Q = B' + A'·Q
```

Bacalah begini: pompa hidup kalau B kering (B' = 1), atau kalau pompa sudah hidup (Q = 1) dan sensor atas belum basah (A' = 1). Suku A'·Q adalah memorinya. Sekali Q hidup, suku itu menahan Q tetap hidup sampai A basah.

Bentuk ini sama dengan SR latch NAND, yaitu rangkaian pengunci satu bit dari dua gerbang NAND. Masukan SET dan RESET-nya aktif rendah: SET dari sinyal B, RESET dari kebalikan A. SET terjadi saat B kering, RESET saat A basah. Kombinasi terlarang (B kering dan A basah bersamaan) tidak mungkin terjadi di tandon sungguhan. Kalau terjadi di simulasi, B menang dan pompa hidup.

Di rangkaian ini, memori itu bukan chip. Memori dibuat oleh kontak pada relay K1. Relay adalah saklar yang digerakkan elektromagnet. Saat pompa hidup, koil K1 dialiri arus, kontak COM (common) ke NO (normally open) menutup, dan 5 V dikirim kembali ke titik H. Selama H tinggi, pompa tetap hidup walaupun B sudah basah. Saat A basah, T1 menarik H ke 0 V. Pompa mati, koil K1 kehilangan arus, dan kontaknya terbuka. Sekarang H tetap rendah walaupun A kering lagi, karena tidak ada lagi 5 V yang masuk. Pompa menunggu sampai B kering.

## Cara kerja dalam lima langkah

Urutan sinyalnya lebih mudah diikuti kalau dibaca sebagai perjalanan air.

1. Tandon kosong. B kering, T2 mati, NB tinggi. Z tinggi, T3 hidup, koil K1 dan K2 dialiri arus. Kontak K1 menutup dan mengunci H, kontak K2 menutup dan pompa menyala.
2. Air melewati B. B basah, T2 hidup, NB rendah. Tetapi kontak K1 masih menutup dan mengirim 5 V ke H. Z tetap tinggi, jadi pompa tetap hidup.
3. Air mencapai A. A basah, T1 hidup, H ditarik ke 0 V. Z rendah, T3 mati, kontak K1 dan K2 terbuka. Pompa mati.
4. Air turun melewati A. A kering, T1 mati. Kontak K1 sudah terbuka, jadi tidak ada 5 V yang masuk ke H. H tetap rendah, pompa tetap mati.
5. Air turun sampai B kering. NB tinggi lagi, Z tinggi, dan pompa menyala. Siklus kembali ke langkah 1.

Langkah 2 dan 4 adalah inti histeresis. Sensor memberi nilai yang sama, tetapi keadaan relay berbeda.

## Rangkaian: empat blok

Rangkaian dibagi menjadi empat blok. Setiap blok punya satu tugas, dan tugas itu bisa dibaca dari persamaan di atas.

<figure>
  <img src="/images/blog/eldas-blok-diagram.webp" alt="Diagram blok sistem: sensor B dan A, pembalik NOT, pendeteksi AND, gerbang OR, penggerak T3, koil relay K1 dan K2, serta kontak K1 sebagai memori." width="1344" height="738" loading="lazy" />
  <figcaption>Empat blok rangkaian. Sensor B menghasilkan NB, sensor A dan kontak K1 menghasilkan H, lalu NB dan H masuk ke gerbang OR.</figcaption>
</figure>

### Blok 1: sensor B dan pembalik

Potensiometer B berperan sebagai sensor permukaan air. Tegangan di kaki tengahnya (wiper) bergerak dari 0 V sampai 5 V. Putaran penuh ke sisi 5 V berarti basah, ke sisi 0 V berarti kering. R2 dan R3 yang sama-sama 4,7 kΩ membentuk pembagi tegangan. T2 membalik sinyal itu: saat B basah, T2 jenuh (sepenuhnya menghantar) dan NB turun ke sekitar 0 V. Saat B kering, R6, resistor pull-up, menarik NB naik ke rel 5 V. C1 100 µF memperlambat perubahan tegangan supaya riak air tidak membuat NB berkedip.

<figure>
  <img src="/images/blog/eldas-sensor-b.webp" alt="Blok sensor B: potensiometer B, R2 dan R3 4,7 kΩ, C1 100 µF, transistor T2, dan R6 330 ohm menghasilkan NB." width="1344" height="610" loading="lazy" />
  <figcaption>Sensor B dan pembalik T2. NB rendah saat B basah, dan tinggi saat B kering.</figcaption>
</figure>

### Blok 2: sensor A dan memori

Sensor A memakai susunan yang sama (R1, R4, dan C2), tetapi kolektor T1 menjadi titik H. H juga mendapat 5 V dari kontak K1. Jadi H tinggi hanya kalau dua syarat terpenuhi: A kering dan K1 menutup. Saat A basah, T1 menarik H ke 0 V dan memutus rantai memori.

<figure>
  <img src="/images/blog/eldas-sensor-a.webp" alt="Blok sensor A: potensiometer A, R1, R4, dan C2 masuk ke T1; kontak K1 mengirim 5 V lewat R5 330 ohm ke titik H." width="1344" height="614" loading="lazy" />
  <figcaption>Sensor A dan kontak memori K1. H tinggi hanya saat A kering dan kontak K1 masih menutup.</figcaption>
</figure>

### Blok 3: gerbang OR dan penggerak relay

D1 dan D2 membentuk gerbang OR. Z mengikuti tegangan tertinggi antara NB dan H, dikurangi jatuh tegangan dioda sekitar 0,7 V. Dioda pada sisi yang rendah menutup, sehingga tidak menarik turun sisi yang tinggi. Z masuk ke basis T3 lewat R7. T3 menyalakan koil K1 dan K2. D3 menjadi jalur flyback, yaitu jalan bagi arus koil saat T3 mati.

<figure>
  <img src="/images/blog/eldas-gerbang-or.webp" alt="Gerbang OR dioda D1 dan D2, penggerak T3, koil relay K1 dan K2, serta dioda flyback D3." width="1344" height="572" loading="lazy" />
  <figcaption>Gerbang OR dari D1 dan D2. T3 menggerakkan kedua koil relay, dan D3 menahan lonjakan tegangan saat T3 mati.</figcaption>
</figure>

### Blok 4: saklar pompa

Kontak K2 menghubungkan baterai 9 V ke motor DC. Rangkaian 9 V terpisah dari rel 5 V supaya lonjakan arus motor tidak mengganggu logika. Relay LU-5-R yang dipakai berbatas arus 3 A, dan arus motor harus diukur untuk memastikan jauh di bawah batas itu.

<figure>
  <img src="/images/blog/eldas-relay-pompa.webp" alt="Rangkaian pompa: baterai 9 V, kontak K2, dan motor M1; kontak K2 menutup saat koil dialiri arus." width="1344" height="424" loading="lazy" />
  <figcaption>Kontak K2 menjadi saklar motor 9 V. Rangkaian motor tidak terhubung ke rel 5 V; hanya ground yang disatukan.</figcaption>
</figure>

## Perhitungan

Semua nilai dihitung sebelum dirakit. Hasilnya dipakai untuk memilih resistor dan memeriksa apakah transistor benar-benar jenuh.

### Ambang sensor

Transistor mulai menghantar saat tegangan basis-emitor sekitar 0,7 V. Basis dibentuk oleh pembagi R_seri dan R_bawah, keduanya 4,7 kΩ.

```text
V_wiper = 0,7 V × (R_seri + R_bawah) / R_bawah
        = 0,7 V × (4,7 kΩ + 4,7 kΩ) / 4,7 kΩ
        = 1,4 V

1,4 V / 5 V × 100% = 28%
```

Ambangnya sekitar 28% putaran potensiometer. Di bawah ambang, sensor dianggap kering. Di atasnya, sensor dianggap basah.

### Arus basis dan kolektor

Saat wiper berada di 5 V, arus basis T2 dihitung dari dua jalur resistor:

```text
I_B = (5 V − 0,7 V) / 4,7 kΩ − 0,7 V / 4,7 kΩ
    = 0,915 mA − 0,149 mA
    ≈ 0,77 mA
```

Saat transistor jenuh, tegangan kolektor-emitor sekitar 0,2 V. Arus kolektornya:

```text
I_C = (5 V − 0,2 V) / 330 Ω
    ≈ 14,5 mA
```

Penguatan yang dibutuhkan hanya:

```text
β_min = I_C / I_B
      = 14,5 mA / 0,77 mA
      ≈ 19
```

Transistor NPN umum punya β sekitar 100, jadi transistor pasti jenuh. Daya resistor pull-up juga aman:

```text
P_R = (5 V − 0,2 V)² / 330 Ω
    ≈ 70 mW
```

Resistor 1/4 W berbatas 250 mW, jadi 70 mW jauh di bawah batas.

### Filter RC

C1 100 µF dipasang paralel dengan R3. Dari sisi kapasitor, R2 dan R3 terlihat paralel:

```text
R_Thevenin = 4,7 kΩ ∥ 4,7 kΩ
           = 2,35 kΩ

τ = R_Thevenin × C1
  = 2,35 kΩ × 100 µF
  ≈ 0,24 s

5τ ≈ 1,2 s
```

Dalam satu τ, tegangan mencapai sekitar 63% nilai akhir. Dalam 5τ, sekitar 1,2 detik, tegangan mencapai 99%. Riak air yang lebih cepat dari itu tidak akan terbaca.

### Tegangan NB dan Z

NB tidak mencapai 5 V karena arus basis T3 ikut mengalir lewat R6:

```text
NB = 5 V − I_B(T3) × R6
   ≈ 5 V − 5,5 mA × 330 Ω
   ≈ 3,2 V
```

Tegangan Z saat satu jalur aktif:

```text
Z (satu jalur) = 5 V − 0,7 V − 5,5 mA × 330 Ω
               ≈ 2,5 V

Z (dua jalur)  ≈ 3,1 V
```

Saat dua jalur aktif, NB dan H sama-sama tinggi, sehingga R5 dan R6 terlihat paralel dan Z naik.

## Hasil pengukuran

Dua angka yang paling penting adalah tegangan NB saat sensor kering dan tegangan kolektor-emitor (V_CE) transistor saat jenuh.

<p class="table-label">Tabel 3: Perbandingan hitung dan ukur</p>

| Titik ukur | Kondisi | Hitung | Ukur |
| --- | --- | --- | --- |
| NB | B kering, satu jalur aktif | ≈ 3,2 V | 3,17 V |
| V_CE T2 | B basah, jenuh | ≤ 0,2 V | 36,5 mV |

NB berhenti di 3,17 V karena sebagian tegangan 5 V jatuh di R6 akibat arus basis T3. Angka ini bukan kesalahan pengukuran. Hasilnya justru membuktikan bahwa perhitungan rangkaian bekerja.

## Urutan pengujian

Karena sistem punya memori, urutan pengujian sama pentingnya dengan nilai sensor. Melompati langkah bisa membuat kesimpulan salah. Tabel ini menunjukkan keadaan setelah rangkaian stabil, bukan sesaat setelah sensor berubah.

<p class="table-label">Tabel 4: Skenario pengujian dan keadaan internal</p>

| Langkah | Kondisi | B | A | K1 | NB | H | Pompa |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Kosong | 0 | 0 | tertutup | tinggi | tinggi | hidup |
| 2 | Terisi setengah | 1 | 0 | tertutup | rendah | tinggi | tetap hidup |
| 3 | Penuh | 1 | 1 | terbuka | rendah | rendah | mati |
| 4 | Air turun ke setengah | 1 | 0 | terbuka | rendah | rendah | tetap mati |
| 5 | Kosong lagi | 0 | 0 | tertutup | tinggi | tinggi | hidup |

Langkah 2 dan 4 punya nilai B dan A yang sama, tetapi hasilnya berbeda. Di langkah 2 kontak K1 masih tertutup karena pompa sedang mengisi. Di langkah 4 K1 sudah terbuka karena pompa sudah mati. Itulah memori yang bekerja.

## Tujuh modul dalam satu produk

Tugas Besar ini mensyaratkan minimal lima modul praktikum. Produk kami memakai tujuh.

| Modul | Dipakai untuk | Bukti |
| --- | --- | --- |
| Resistor dan Hukum Ohm | pembatas arus basis dan pull-up kolektor | arus dan tegangan R1 sampai R7 |
| Pembagi tegangan | potensiometer dan pasangan resistor sebagai penentu ambang | tegangan wiper dan basis |
| Daya, kapasitor, dan induktor | filter RC dan koil relay | waktu naik tegangan, tegangan koil |
| Dioda | gerbang OR dan dioda flyback | tegangan Z dan katoda D3 |
| Transistor BJT | T1 dan T2 sebagai pembalik, T3 sebagai penggerak relay | V_CE saat jenuh |
| DTL | gerbang NOT dan OR dari transistor dan dioda diskrit | tabel kebenaran terukur |
| Relay | K1 sebagai memori, K2 sebagai saklar pompa | tegangan koil dan pompa |

Setiap modul memenuhi tiga syarat: berperan nyata di rangkaian, nilainya dihitung, dan hasilnya dibuktikan dengan pengukuran.

<figure>
  <img src="/images/blog/eldas-skema-lengkap.webp" alt="Skema lengkap sistem: dua blok sensor, gerbang OR dioda, penggerak T3, relay K1 dan K2, dioda flyback D3, motor M1, dan baterai 9 V." width="1115" height="769" loading="lazy" />
  <figcaption>Skema lengkap sistem. Semua blok bertemu di sini: dua sensor, memori K1, gerbang OR, penggerak relay, dan saklar motor K2.</figcaption>
</figure>

## Pertanyaan yang sering muncul

**Kenapa butuh dua sensor?** Satu sensor membuat pompa menyala dan mati berulang di sekitar ambang. Dua sensor memberi dua ambang berbeda, satu untuk menyalakan dan satu untuk mematikan.

**Apa fungsi relay K1?** Kontaknya mengirim 5 V kembali ke titik H selama pompa hidup. Itulah memori yang menahan pompa tetap mengisi setelah B basah.

**Apa fungsi relay K2?** Relay K2 adalah saklar beban. Transistor tidak mampu mengalirkan arus motor, dan relay memisahkan rangkaian 5 V dari 9 V.

**Kenapa ada dioda D3?** Koil relay adalah induktor. Tanpa D3, lonjakan tegangan saat T3 mati bisa merusak transistor.

**Kenapa NB hanya sekitar 3,2 V, bukan 5 V?** Arus basis T3 mengalir lewat R6, sehingga ada tegangan yang jatuh di resistor itu.

**Bagaimana mengubah ambang sensor?** Ubah rasio resistor pembagi. Contohnya:

```text
V_wiper = 0,7 V × (10 kΩ + 4,7 kΩ) / 4,7 kΩ
        ≈ 2,2 V
```

**Apakah ini SR latch?** Ya. Persamaan Q = B' + A'·Q sama dengan latch NAND, dengan SET dari sinyal B dan RESET dari kebalikan A.

## Penutup

Rangkaian ini dibangun dari komponen yang semuanya dipelajari di praktikum: tiga transistor, dua relay, tiga dioda, dua potensiometer, beberapa resistor, dua kapasitor, dan satu motor DC. Tidak ada mikrokontroler, tidak ada IC. Semua keputusan dibuat oleh pembagi tegangan, gerbang dioda, dan satu kontak relay yang mengingat keadaan sebelumnya.

Justru karena itu tugas ini terasa memuaskan. Histeresis yang biasanya diselesaikan dengan kode di mikrokontroler harus dibangun dari perilaku fisik komponen. Setelah rangkaiannya bekerja, kami jadi lebih menghargai relay: satu kontak yang menutup dan membuka bisa menjadi memori yang cukup untuk membuat pompa air berhenti berkedip.

Versi sistem digital dari masalah ini, yang memakai D flip-flop dan gerbang logika, kami tulis di [Pompa tandon yang berhenti nyala-mati](/blog/pompa-tandon-berhenti-nyala-mati/).

Tugas Besar ini dikerjakan untuk Praktikum Elektronika Dasar 2026, Teknik Komputer, Universitas Diponegoro. Rangkaian lengkapnya bisa dibuka di Tinkercad:

- [Tandon Air Khas Pak Agung di Tinkercad](https://www.tinkercad.com/things/3isgzUxWT5E-tandon-air-khas-pak-agung-eldas)

## Temukan saya di LinkedIn dan Instagram!

- [LinkedIn: Muhammad Yusuf Sintara](https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/)
- [Instagram: @keinan_2117](https://www.instagram.com/keinan_2117/)
