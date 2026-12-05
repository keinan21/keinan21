---
title: 'Pompa tandon yang berhenti nyala-mati: histeresis dengan satu D flip-flop'
description: 'Satu sensor ketinggian air membuat pompa menyala-mati. Satu D flip-flop dan beberapa gerbang logika membuatnya menyala sampai penuh, lalu diam sampai kosong.'
dek: 'Tugas Akhir Praktikum Sistem Digital, 2026'
pubDate: 2026-12-05
tags: ['sistem-digital', 'fsm', 'tinkercad']
lang: 'id'
draft: false
---

Pompa air di rumah yang dioperasikan dengan saklar manual punya dua masalah yang sering muncul: pompa lupa dimatikan sehingga air meluap, atau pompa lupa dinyalakan sehingga tandon kosong saat air dibutuhkan. Solusi yang tampak paling sederhana adalah memasang satu sensor ketinggian air, lalu membiarkannya menyalakan pompa saat air rendah dan mematikannya saat air tinggi.

Masalahnya muncul tepat di sekitar ambang sensor. Permukaan air tidak pernah diam; riak dan gelombang kecil membuat sensor basah dan kering bergantian dalam hitungan detik. Pompa pun menyala dan mati berulang kali. Motor pompa tidak dirancang untuk siklus secepat itu, dan tagihan listrik ikut naik.

Yang dibutuhkan adalah sistem yang mengingat apa yang sedang dikerjakan pompa. Kalau pompa sedang mengisi, biarkan ia mengisi sampai tandon penuh. Kalau pompa sedang menunggu, biarkan ia menunggu sampai tandon benar-benar kosong. Perilaku ini disebut histeresis, dan di sistem digital ia cukup diwujudkan dengan satu flip-flop.

## Dua sensor, dua keadaan, satu variabel

Tugas akhir Praktikum Sistem Digital kami memakai dua sensor: A di bagian atas tandon dan B di bagian bawah. Nilai 1 berarti sensor basah, 0 berarti kering. Kombinasi AB = 10, yaitu sensor atas basah sementara sensor bawah kering, mustahil terjadi di tandon sungguhan karena air tidak bisa menyentuh sensor atas tanpa lebih dulu melewati sensor bawah. Kombinasi itu kami perlakukan sebagai tanda sensor rusak.

Pompa hanya punya dua keadaan: MATI dan HIDUP. Karena hanya ada dua keadaan, satu variabel keadaan Y sudah cukup, dan satu D flip-flop menyimpannya. Aturan perpindahannya sederhana:

- Dari MATI, pompa hanya boleh hidup saat AB = 00, yaitu tandon kosong.
- Dari HIDUP, pompa mati saat AB = 11 (penuh) atau AB = 10 (sensor rusak).
- Di luar itu, pompa bertahan di keadaannya.

Aturan ketiga itulah histeresisnya. Saat air naik melewati B dan saat air turun melewati A, kombinasi sensornya sama-sama AB = 01, tetapi pompa bisa berada di keadaan yang berbeda. Yang membedakan hanya nilai Y sebelumnya.

<figure>
  <img src="/images/blog/sisdig-fsm.webp" alt="Diagram FSM dua keadaan: MATI dengan Y = 0 dan Z = 0, HIDUP dengan Y = 1 dan Z = 1; panah AB = 00 menuju HIDUP, panah AB = 11 atau 10 menuju MATI." width="1344" height="526" loading="lazy" />
  <figcaption>Diagram FSM sistem. Pompa hanya berpindah keadaan saat tandon kosong (AB = 00) atau penuh (AB = 11); riak di sekitar sensor tidak cukup untuk mengubahnya.</figcaption>
</figure>

<p class="table-label">Tabel 1: State assignment table</p>

| Present state Y | AB = 00 | AB = 01 | AB = 11 | AB = 10 | Output Z |
| --- | --- | --- | --- | --- | --- |
| 0 (MATI) | 1 | 0 | 0 | 0 | 0 |
| 1 (HIDUP) | 1 | 1 | 0 | 0 | 1 |

Karena memakai D flip-flop, tabel eksitasi tidak perlu dihitung terpisah: masukan D sama dengan next state.

## Dari peta Karnaugh ke gerbang NAND

Empat baris tabel di atas cukup untuk mengisi K-map dua variabel. Dua kelompok angka 1 muncul: kolom AB = 00 dan baris Y = 1 pada kolom AB = 00 dan 01. Hasilnya:

D = A'B' + A'Y

<p class="table-label">Tabel 2: K-map untuk masukan D</p>

| Y \ AB | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 |

Ada satu godaan yang sengaja kami tolak. Kalau sel AB = 10 dianggap don't care, persamaannya memendek menjadi D = B' + A'Y. Sayangnya bentuk pendek itu membuat pompa hidup saat sensor rusak. Kami memilih persamaan yang lebih panjang demi keamanan: sensor yang tidak masuk akal harus mematikan pompa, bukan menyalakannya.

Persamaan itu dibangun dari tiga gerbang NAND. Dua inverter lebih dulu membentuk A' dan B'. NAND pertama menghitung (A'B')', NAND kedua menghitung (A'Q)', dan NAND ketiga menggabungkan keduanya menjadi D = A'B' + A'Q. Umpan balik Q dari keluaran flip-flop ke gerbang NAND kedua itulah yang membuat pompa mengingat keadaannya sendiri.

<figure>
  <img src="/images/blog/sisdig-pompa-nand.webp" alt="Diagram blok fungsi pompa: inverter A dan B, tiga gerbang NAND, dan D flip-flop 7474 dengan umpan balik Q; D = A'B' + A'Q." width="1344" height="544" loading="lazy" />
  <figcaption>Fungsi pompa dibangun dari dua inverter dan tiga NAND. Umpan balik Q ke NAND kedua adalah bagian yang menyimpan keadaan pompa.</figcaption>
</figure>

## Lampu indikator dan pendeteksi sensor rusak

Selain pompa, sistem menyalakan empat LED: Kosong, Penuh, Setengah, dan Error. Persamaannya diturunkan dari tabel yang sama:

- Kosong = A'B'
- Penuh = AB
- Setengah = (A'B' + AB)' = A'B + AB'
- Error = AB' + AY = A(B' + Y)

Lampu Error menyala pada dua situasi. Pertama, saat sensor rusak (A = 1, B = 0). Kedua, saat tandon baru penuh padahal pompa belum sempat mati (A = 1, Y = 1). Situasi kedua hanya bertahan satu pulsa clock, jadi Error berkedip sebentar lalu padam bersama pompa. Pada simulasi, kedipan ini justru berguna: ia menunjukkan bahwa urutan kejadian berjalan seperti yang dirancang.

<figure>
  <img src="/images/blog/sisdig-led-kosong.webp" alt="Rangkaian lampu Kosong: inverter A dan B masuk gerbang AND, lalu resistor 330 ohm dan LED ke ground; Kosong = A'B'." width="1344" height="400" loading="lazy" />
  <figcaption>Lampu Kosong menyala hanya saat kedua sensor kering, Kosong = A'B'.</figcaption>
</figure>

<figure>
  <img src="/images/blog/sisdig-led-penuh.webp" alt="Rangkaian lampu Penuh: A dan B langsung masuk gerbang AND, lalu resistor 330 ohm dan LED ke ground; Penuh = AB." width="1344" height="400" loading="lazy" />
  <figcaption>Lampu Penuh memakai satu gerbang AND tanpa inverter, Penuh = AB.</figcaption>
</figure>

<figure>
  <img src="/images/blog/sisdig-led-setengah.webp" alt="Rangkaian lampu Setengah: dua gerbang AND membentuk Kosong dan Penuh, keduanya masuk OR lalu inverter; Setengah = A'B + AB'." width="1344" height="464" loading="lazy" />
  <figcaption>Lampu Setengah adalah kebalikan dari gabungan Kosong dan Penuh, Setengah = A'B + AB'.</figcaption>
</figure>

<figure>
  <img src="/images/blog/sisdig-led-error.webp" alt="Rangkaian lampu Error: Q dan B' masuk OR, hasilnya di-AND dengan A, lalu resistor 330 ohm dan LED; Error = A(B' + Q)." width="1344" height="420" loading="lazy" />
  <figcaption>Lampu Error menyala saat A basah tetapi B kering, atau saat pompa masih hidup ketika tandon sudah penuh.</figcaption>
</figure>

## Rangkaian: enam IC, satu transistor, satu dioda

Sistem dirakit dari IC yang dipakai sepanjang praktikum: 74HC04 untuk NOT, 74HC00 untuk NAND, 74HC08 untuk AND, 74HC32 untuk OR, 74HC74 untuk D flip-flop, dan LM555 sebagai clock. Tujuh modul praktikum terpakai: Modul I (trainer board), II (AND/NAND), III (OR/NOR), V (AND-OR dua level), VI (NAND-NAND), VII (OR-AND), dan XII (flip-flop).

Clock dari LM555 dirangkai astable dengan R1 = 10 kΩ, R2 = 47 kΩ, dan C1 = 4,5 µF. Frekuensinya:

f ≈ 1,44 / ((R1 + 2R2) × C1) ≈ 3 Hz

Tiga denyut per detik cukup cepat untuk pengujian meja, tetapi masih cukup lambat untuk mata mengikuti perpindahan lampu.

<figure>
  <img src="/images/blog/sisdig-clock-555.webp" alt="Rangkaian clock LM555 astable dengan R1 10 kΩ, R2 47 kΩ, dan C1 4,5 µF; keluaran pin 3 menuju CLK 7474 dan LED clock." width="1344" height="632" loading="lazy" />
  <figcaption>Clock LM555 dalam konfigurasi astable. Nilai R1, R2, dan C1 menghasilkan denyut sekitar 3 Hz.</figcaption>
</figure>

Keluaran flip-flop tidak mampu mengalirkan arus motor, jadi Q masuk ke basis transistor NPN melalui resistor. Transistor menghubungkan motor ke ground, dan dioda flyback dipasang paralel dengan motor untuk menahan lonjakan tegangan saat transistor mati. Motor memakai baterai 9 V terpisah, dengan ground disatukan ke ground logika 5 V.

<figure>
  <img src="/images/blog/sisdig-motor-driver.webp" alt="Rangkaian penggerak motor: Q melalui resistor 330 ohm ke basis T1 NPN, motor M1 dan dioda flyback D2 pada catu 9 V." width="1344" height="596" loading="lazy" />
  <figcaption>Penggerak motor: T1 menyaklar arus motor 9 V, D2 menahan lonjakan induktif saat T1 mati.</figcaption>
</figure>

Pada trainer board, rangkaian 555 diganti blok Clock & Pulser bawaan, sedangkan motor, transistor, dan baterai 9 V tidak tersedia. LED Pompa berperan sebagai pompa, dan penggerak motor cukup ditunjukkan di simulasi.

<figure>
  <img src="/images/blog/sisdig-rangkaian-gabungan.webp" alt="Diagram rangkaian gabungan: sensor A dan B, lima fungsi logika, D flip-flop, clock 555, penggerak motor, dan empat LED indikator." width="1344" height="826" loading="lazy" />
  <figcaption>Rangkaian gabungan. Fungsi pompa memakai Modul VI dan XII, lampu Error memakai Modul VII, Setengah memakai Modul V, sedangkan Kosong dan Penuh memakai AND.</figcaption>
</figure>

## Hasil pengujian

Pengujian di Tinkercad mengikuti urutan naik dan turunnya air. Setiap baris membutuhkan satu pulsa clock.

<figure>
  <img src="/images/blog/sisdig-tinkercad.webp" alt="Tangkapan layar rangkaian pada Tinkercad: dua breadboard, IC 74HC04, 74HC00, 74HC08, 74HC32, 74HC74, dan 555, lima LED, motor DC, serta baterai 9 V." width="1002" height="766" loading="lazy" />
  <figcaption>Rangkaian yang dirakit di Tinkercad. Saklar A, B, dan CLR ada di kiri atas; IC logika dan 555 di breadboard atas; LED, transistor, motor, dan baterai 9 V di breadboard bawah.</figcaption>
</figure>

<p class="table-label">Tabel 3: Hasil uji coba sistem</p>

| Langkah | A | B | LED menyala sebelum clock | Pompa setelah clock |
| --- | --- | --- | --- | --- |
| 1. Air di tengah (awal) | 0 | 1 | Setengah | Mati |
| 2. Tandon kosong | 0 | 0 | Kosong | Hidup |
| 3. Air lewat B | 0 | 1 | Setengah | Tetap hidup |
| 4. Air sampai A | 1 | 1 | Penuh, Error sebentar | Mati |
| 5. Air turun lewat A | 0 | 1 | Setengah | Tetap mati |
| 6. Air turun sampai B kering | 0 | 0 | Kosong | Hidup lagi |
| 7. Sensor rusak | 1 | 0 | Setengah, Error | Mati, Error menyala |

Baris 3 dan 5 adalah bukti histeresis. Kombinasi sensornya identik, AB = 01, tetapi pompa tetap hidup di baris 3 dan tetap mati di baris 5. Yang membedakan hanya nilai Y dari langkah sebelumnya. Tanpa flip-flop, kedua baris akan menghasilkan keluaran yang sama dan pompa akan berkedip setiap kali air melewati sensor bawah.

Baris 7 menguji jalur keselamatan. Saat A basah tetapi B kering, pompa dipaksa mati dan lampu Error menyala terus. Lampu Setengah juga ikut menyala karena kombinasinya memang A ≠ B, tetapi Error membuat kondisi rusak itu mudah dibedakan.

## Tiga catatan perbaikan

Laporan tugas akhir ini mencantumkan beberapa catatan perbaikan yang belum sempat diterapkan di berkas simulasi.

Pertama, resistor basis R3 sebaiknya 1 kΩ, bukan 330 Ω. Dengan 330 Ω, arus basis sekitar 13 mA, terlalu besar untuk keluaran 74HC74 yang dibatasi sekitar 4 mA. Kedua, B' dibuat dari dua inverter yang keluarannya disambung; satu inverter sudah cukup. Ketiga, ada kabel sisa dari U4 pin 5 ke U2 pin 10 yang tidak dipakai, dan masukan gerbang yang tidak terpakai sebaiknya dihubungkan ke GND agar tidak menggantung.

Temuan ini mungkin terdengar kecil, tetapi justru itu yang membedakan simulasi yang berjalan dari rangkaian yang siap dipindahkan ke trainer board. Di Tinkercad, pin yang mengambang tidak selalu menimbulkan masalah. Di papan sungguhan, pin seperti itu mengumpulkan derau dan membuat logika berperilaku acak.

## Yang kami pelajari

Rangkaian ini kecil: enam IC, satu flip-flop, satu transistor. Tetapi ia memuat hampir seluruh isi praktikum sistem digital dalam satu sistem yang bekerja: gerbang dasar, rangkaian dua level, flip-flop, clock, dan penggerak beban.

K-map hanya alat bantu. Pelajaran terbesarnya adalah bahwa satu bit ingatan mengubah perilaku sistem secara menyeluruh. Tanpa flip-flop, rangkaian yang sama hanya menjadi saklar otomatis yang berkedip. Dengan flip-flop dan umpan balik Q, rangkaian itu menjadi pengendali yang tahu kapan harus mulai dan kapan harus berhenti.

Masalah yang sama juga kami kerjakan dari sisi elektronika dasar, dengan komponen diskrit tanpa IC. Tulisan itu ada di [Tandon air dua level tanpa IC](/blog/tandon-air-dua-level-tanpa-ic/).

Tugas akhir ini dikerjakan bersama Rafsanjani Raffa Syahzidan, Radhitya Kurnia Asmara, dan Sabrina Haqni Naura Arif untuk Praktikum Sistem Digital, Teknik Komputer, Universitas Diponegoro. Rangkaian lengkapnya bisa dibuka di Tinkercad:

- [Sistem Kontrol Pompa Tandon Air Otomatis di Tinkercad](https://www.tinkercad.com/things/16F65kOszm4-tugas-akhir-sistem-digital)

## Temukan saya di LinkedIn dan Instagram!

- [LinkedIn: Muhammad Yusuf Sintara](https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/)
- [Instagram: @keinan_2117](https://www.instagram.com/keinan_2117/)
