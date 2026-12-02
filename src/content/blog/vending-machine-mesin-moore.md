---
title: 'Merancang vending machine Rp4.000 dengan 13 state mesin Moore'
description: 'Bedah logika sekuensial: empat D flip-flop dan peta Karnaugh enam variabel untuk validasi koin, urutan botol, lalu kembalian.'
dek: 'Tugas Sistem Digital Lanjut, 2026'
pubDate: 2026-11-28
tags: ['sistem-digital', 'moore', 'verilog']
lang: 'id'
draft: false
---

<figure>
  <img src="/images/blog/vending-cover.webp" alt="Sampul artikel: angka “4.000” lalu tulisan “VENDING MACHINE”, ilustrasi orang memasukkan uang ke mesin penjual, dan ikon botol, koin, serta jam." width="1376" height="768" />
</figure>

## Pendahuluan

Rangkaian sekuensial adalah rangkaian digital yang keluarannya bergantung pada masukan saat ini sekaligus pada riwayat masukan sebelumnya. Riwayat itu disimpan sebagai kondisi keadaan (_state_) di dalam _flip-flop_. Karena sifat penyimpanan itulah vending machine menjadi contoh yang sulit digantikan saat menjelaskan rangkaian sekuensial: mesin harus mencatat berapa uang yang sudah masuk sebelum memutuskan kapan mengeluarkan produk dan berapa kembalian yang harus dibayar.

Tulisan ini merangkum tugas kelompok mata kuliah Sistem Digital Lanjut: merancang mesin penjual otomatis yang menjual sebotol air mineral seharga Rp4.000 dan menerima pecahan Rp1.000, Rp2.000, serta Rp5.000. Satu ketentuan membuat persoalannya jadi menarik: botol harus keluar lebih dulu, baru kembalian. Artinya mesin tidak boleh melupakan besaran kembalian selama botol sedang dikeluarkan. Ketentuan urutan sederhana itu langsung menambah jumlah state yang dibutuhkan, dan di situlah sebagian besar pekerjaan perancangan ini habis.

## Spesifikasi dan asumsi

- Mesin bersifat sinkron terhadap clock, dan paling banyak satu lembar uang masuk pada tiap siklus.
- Uang yang sudah masuk ke mesin tidak bisa ditarik kembali.
- Uang yang masuk diakumulasikan di dalam state.
- Begitu total uang mencapai Rp4.000 atau lebih, mesin berpindah ke state pengeluaran dan tidak lagi menanggapi masukan sampai transaksi selesai.
- Uang terbanyak yang mungkin ada di mesin sebelum pembayaran terakhir adalah Rp3.000.
- Dengan pembayaran terakhir Rp5.000, total tertinggi adalah Rp8.000, sehingga kembalian terbesar Rp4.000.
- State botol keluar selalu dieksekusi lebih dulu daripada state kembalian.

## Mengapa Moore memaksa dua kali state

Pada mesin Moore, keluaran hanya ditentukan oleh state, bukan oleh masukan. Konsekuensinya sederhana tetapi berantai: botol dan kembalian tidak bisa berbagi satu state, karena keduanya keluaran berbeda yang harus muncul pada siklus berbeda. Botol mendapat deretan state sendiri (B0 sampai B4), kembalian juga (C1 sampai C4). Keluaran baru muncul satu siklus clock setelah state tersebut dimasuki.

Justru karena itu, urutan "botol dulu, kembalian kemudian" terpenuhi secara alami oleh struktur Moore: setiap state B menunjuk ke state C dengan nomor yang sama, dan setiap state C menunjuk kembali ke S0. Tidak ada logika tambahan untuk mengingat urutan, karena urutannya sudah menjadi bentuk diagramnya.

Harga yang dibayar adalah state ekstra. Setiap nilai kembalian yang mungkin perlu satu state botol dan satu state kembalian: B0 sampai B4 untuk kembalian Rp0 sampai Rp4.000, ditambah C1 sampai C4. Bersama empat state akumulasi uang, totalnya 13 state.

## Pengkodean masukan dan keluaran

Masukan dikodekan dengan 2 bit, w2w1. Keluaran dikodekan dengan 4 bit, Z4Z3Z2Z1: Z4 menandai botol keluar, sedangkan Z3Z2Z1 menyatakan nilai kembalian dalam kelipatan Rp1.000.

<p class="table-label">Tabel 1 — Pengkodean masukan</p>

| w2 w1 | Arti |
| --- | --- |
| 00 | Tidak ada uang yang dimasukkan |
| 01 | Uang Rp1.000 |
| 10 | Uang Rp2.000 |
| 11 | Uang Rp5.000 |

<p class="table-label">Tabel 2 — Pengkodean keluaran</p>

| Z4 Z3 Z2 Z1 | Arti |
| --- | --- |
| 0000 | Tidak ada keluaran |
| 1000 | Botol dikeluarkan |
| 0001 | Kembalian Rp1.000 |
| 0010 | Kembalian Rp2.000 |
| 0011 | Kembalian Rp3.000 |
| 0100 | Kembalian Rp4.000 |

## Tiga belas state

Empat state pertama, S0 sampai S3, menyimpan jumlah uang yang sudah masuk. State B0 sampai B4 mengeluarkan botol, dan B1 sampai B4 sekaligus mengingat besar kembalian yang masih tertunda. State C1 sampai C4 mengeluarkan kembalian. B0 dipakai ketika uang pas Rp4.000, sehingga tidak ada kembalian yang perlu diingat.

<p class="table-label">Tabel 3 — Daftar state dan keluarannya</p>

| State | Arti | Keluaran |
| --- | --- | --- |
| S0 | Mesin kosong | Tidak ada |
| S1 | Uang di mesin Rp1.000 | Tidak ada |
| S2 | Uang di mesin Rp2.000 | Tidak ada |
| S3 | Uang di mesin Rp3.000 | Tidak ada |
| B0 | Botol keluar, tanpa kembalian | Botol |
| B1 | Botol keluar, kembalian Rp1.000 menunggu | Botol |
| B2 | Botol keluar, kembalian Rp2.000 menunggu | Botol |
| B3 | Botol keluar, kembalian Rp3.000 menunggu | Botol |
| B4 | Botol keluar, kembalian Rp4.000 menunggu | Botol |
| C1 | Kembalian Rp1.000 keluar | Kembalian Rp1.000 |
| C2 | Kembalian Rp2.000 keluar | Kembalian Rp2.000 |
| C3 | Kembalian Rp3.000 keluar | Kembalian Rp3.000 |
| C4 | Kembalian Rp4.000 keluar | Kembalian Rp4.000 |

## Diagram state

<figure>
  <img src="/images/blog/vending-state.webp" alt="Diagram state mesin Moore: S0 sampai S3 berwarna abu-abu, B0 sampai B4 biru, C1 sampai C4 oranye, dengan label masukan w2w1 pada setiap panah." width="1400" height="1199" loading="lazy" />
  <figcaption>Diagram state mesin Moore. Angka di dalam lingkaran adalah keluaran Z4Z3Z2Z1, label pada panah adalah masukan w2w1. Masukan 00 tidak digambar karena hanya menahan mesin di state yang sama.</figcaption>
</figure>

Jalur akumulasi uang berjalan sebagai deret pendek. Dari S0, uang Rp1.000 membawa mesin ke S1, Rp2.000 ke S2, dan Rp5.000 langsung ke B1 karena totalnya sudah Rp5.000 dengan kembalian Rp1.000. Pola serupa berlanjut: S1 menerima Rp1.000 ke S2, Rp2.000 ke S3, Rp5.000 ke B2. S2 menerima Rp1.000 ke S3, Rp2.000 ke B0 karena uangnya pas, dan Rp5.000 ke B3. Dari S3, uang Rp1.000 menghasilkan B0, Rp2.000 menghasilkan B1, dan Rp5.000 menghasilkan B4.

Selebihnya berjalan tanpa syarat. Dari B1 sampai B4, mesin selalu pindah ke state kembalian bernomor sama, apa pun masukannya. Dari B0 maupun C1 sampai C4, mesin selalu kembali ke S0. Aturan "tidak menanggapi masukan selama transaksi" itulah yang membuat transisi di bagian bawah diagram tidak bercabang.

## State table

<p class="table-label">Tabel 4 — State table mesin Moore</p>

| Present state | w = 00 | w = 01 | w = 10 | w = 11 | Keluaran |
| --- | --- | --- | --- | --- | --- |
| S0 | S0 | S1 | S2 | B1 | 0000 |
| S1 | S1 | S2 | S3 | B2 | 0000 |
| S2 | S2 | S3 | B0 | B3 | 0000 |
| S3 | S3 | B0 | B1 | B4 | 0000 |
| B0 | S0 | S0 | S0 | S0 | 1000 |
| B1 | C1 | C1 | C1 | C1 | 1000 |
| B2 | C2 | C2 | C2 | C2 | 1000 |
| B3 | C3 | C3 | C3 | C3 | 1000 |
| B4 | C4 | C4 | C4 | C4 | 1000 |
| C1 | S0 | S0 | S0 | S0 | 0001 |
| C2 | S0 | S0 | S0 | S0 | 0010 |
| C3 | S0 | S0 | S0 | S0 | 0011 |
| C4 | S0 | S0 | S0 | S0 | 0100 |

## Penetapan kode state

Tiga belas state membutuhkan 4 D flip-flop, sebab 2⁴ = 16 kode tersedia. Kode diberikan berurutan agar mudah dibaca: S0 sampai S3 memakai 0000 sampai 0011, B0 sampai B3 memakai 0100 sampai 0111, B4 memakai 1000, dan C1 sampai C4 memakai 1001 sampai 1100. Tiga kode sisa, 1101, 1110, dan 1111, tidak pernah dipakai sehingga ditandai _don't care_ dan dimanfaatkan saat penyederhanaan.

<p class="table-label">Tabel 5 — State assigned table (next state Y4Y3Y2Y1)</p>

| y4 y3 y2 y1 | w = 00 | w = 01 | w = 10 | w = 11 | Z4 Z3 Z2 Z1 |
| --- | --- | --- | --- | --- | --- |
| 0000 | 0000 | 0001 | 0010 | 0101 | 0000 |
| 0001 | 0001 | 0010 | 0011 | 0110 | 0000 |
| 0010 | 0010 | 0011 | 0100 | 0111 | 0000 |
| 0011 | 0011 | 0100 | 0101 | 1000 | 0000 |
| 0100 | 0000 | 0000 | 0000 | 0000 | 1000 |
| 0101 | 1001 | 1001 | 1001 | 1001 | 1000 |
| 0110 | 1010 | 1010 | 1010 | 1010 | 1000 |
| 0111 | 1011 | 1011 | 1011 | 1011 | 1000 |
| 1000 | 1100 | 1100 | 1100 | 1100 | 1000 |
| 1001 | 0000 | 0000 | 0000 | 0000 | 0001 |
| 1010 | 0000 | 0000 | 0000 | 0000 | 0010 |
| 1011 | 0000 | 0000 | 0000 | 0000 | 0011 |
| 1100 | 0000 | 0000 | 0000 | 0000 | 0100 |
| 1101 | d | d | d | d | d |
| 1110 | d | d | d | d | d |
| 1111 | d | d | d | d | d |

## Peta Karnaugh enam variabel

Fungsi next state Y4, Y3, Y2, dan Y1 masing-masing bergantung pada enam variabel: y4, y3, y2, y1, w2, dan w1. Fungsi keluaran Z4 sampai Z1 hanya bergantung pada empat variabel state, sesuai sifat mesin Moore. Perbedaan jumlah variabel ini terasa di ukuran peta: Y butuh peta 8 × 8, sementara Z cukup 4 × 4.

Penyederhanaan dikerjakan memakai Karnaugh Map Solver daring dalam mode _Sum of Products_. Nomor minterm dihitung sebagai (kode state dalam desimal) × 4 + nilai masukan w2w1, dengan variabel pertama sebagai bit paling berat.

<p class="table-label">Tabel 6 — Isian untuk solver</p>

| Fungsi | Variabel | Minterm | Don't care |
| --- | --- | --- | --- |
| Y4 | y4, y3, y2, y1, w2, w1 | 15, 20–35 | 52–63 |
| Y3 | y4, y3, y2, y1, w2, w1 | 3, 7, 10, 11, 13, 14, 32–35 | 52–63 |
| Y2 | y4, y3, y2, y1, w2, w1 | 2, 5–9, 11, 12, 24–31 | 52–63 |
| Y1 | y4, y3, y2, y1, w2, w1 | 1, 3, 4, 6, 9, 11, 12, 14, 20–23, 28–31 | 52–63 |
| Z4 | y4, y3, y2, y1 | 4–8 | 13–15 |
| Z3 | y4, y3, y2, y1 | 12 | 13–15 |
| Z2 | y4, y3, y2, y1 | 10, 11 | 13–15 |
| Z1 | y4, y3, y2, y1 | 9, 11 | 13–15 |

Hasil penyederhanaan ada di Tabel 7. Tanda petik (') menyatakan komplemen.

<p class="table-label">Tabel 7 — Persamaan hasil penyederhanaan</p>

| Fungsi | Persamaan (sum of products) |
| --- | --- |
| Y4 | (y3·y1) + (y3·y2) + (y4'·y2·y1·w2·w1) + (y4·y3'·y2'·y1') |
| Y3 | (y4·y3'·y2'·y1') + (y4'·y3'·y1'·w2·w1) + (y4'·y3'·y2'·w2·w1) + (y4'·y3'·y2·w2·w1') + (y4'·y3'·y2·y1·w2'·w1) |
| Y2 | (y3·y2) + (y4'·y2·y1'·w1) + (y4'·y2·w2'·w1') + (y4'·y3'·y2'·y1·w1) + (y4'·y3'·y2'·w2·w1') |
| Y1 | (y3·y1) + (y4'·y1·w1') + (y4'·y3'·y1'·w1) |
| Z4 | (y4'·y3) + (y4·y3'·y2'·y1') |
| Z3 | y4·y3 |
| Z2 | y4·y2 |
| Z1 | y4·y1 |

Setiap persamaan di atas sudah dicocokkan kembali dengan seluruh baris Tabel 5, untuk ke-13 state terpakai dan keempat nilai masukan.

## Rangkaian logika

Rangkaian terbagi dua. Bagian kombinasional di kiri menghitung next state Y4 sampai Y1 dari state sekarang (y4 sampai y1) dan masukan (w2, w1). Empat D flip-flop dengan clock bersama menyimpan hasilnya, sehingga masukan D tiap flip-flop sama dengan Y yang bersangkutan. Bagian kombinasional di kanan menghitung Z4 sampai Z1 hanya dari y4 sampai y1. Bentuk komplemen variabel diambil dari gerbang NOT, atau langsung dari keluaran Q' pada flip-flop untuk bit state.

<p class="table-label">Tabel 8 — Kebutuhan gerbang logika</p>

| Fungsi | Gerbang AND | Gerbang OR |
| --- | --- | --- |
| Y4 | 4 AND (2, 2, 5, 4 masukan) | OR 4 masukan |
| Y3 | 5 AND (4, 5, 5, 5, 6 masukan) | OR 5 masukan |
| Y2 | 5 AND (2, 4, 4, 5, 5 masukan) | OR 5 masukan |
| Y1 | 3 AND (2, 3, 4 masukan) | OR 3 masukan |
| Z4 | 2 AND (2, 4 masukan) | OR 2 masukan |
| Z3 | 1 AND (2 masukan) | – |
| Z2 | 1 AND (2 masukan) | – |
| Z1 | 1 AND (2 masukan) | – |

Persamaan di Tabel 7 di atas lalu disambungkan menjadi rangkaian. Gambar 10 menunjukkan hasilnya di Logicly: delapan gerbang AND bertingkat dan gerbang OR di sisi kiri menghitung next state, empat D flip-flop di tengah menyimpannya, dan rangkaian keluaran di kanan menyalakan lampu Z4 sampai Z1.

<figure>
  <img src="/images/blog/vending-circuit.webp" alt="Diagram rangkaian di Logicly: gerbang AND dan OR bertingkat di kiri, empat D flip-flop di tengah, rangkaian keluaran dan empat lampu indikator Z4 sampai Z1 di kanan." width="1360" height="926" loading="lazy" />
  <figcaption>Gambar 10 — Rangkaian vending machine Moore dengan empat D flip-flop di Logicly.</figcaption>
</figure>

## Implementasi Verilog

Rancangan yang sama kemudian ditulis ulang dalam Verilog di EDA Playground. Modul `vending_moore` memuat delapan persamaan SoP dari Tabel 7 dan satu blok `always` yang berperan sebagai empat D flip-flop. Ada satu tambahan yang tidak ada di rancangan kertas: sinyal `rst` asinkron, supaya mesin dijamin mulai dari S0 setiap kali simulasi dijalankan. Reset ini murni urusan implementasi, bukan masukan ketiga di samping w2 dan w1. Port `state` dikeluarkan khusus agar nilai y4 sampai y1 mudah dibaca di gelombang simulasi.

```verilog
// Vending machine Moore: botol Rp4.000, uang 1000/2000/5000
// Botol keluar lebih dulu, kemudian kembalian. Memakai 4 D-FF.
module vending_moore (
    input  wire       clk,
    input  wire       rst,      // reset asinkron (aktif tinggi) -> state S0
    input  wire [1:0] w,        // w2w1: 00 kosong, 01 Rp1.000, 10 Rp2.000, 11 Rp5.000
    output wire [3:0] state,    // y4y3y2y1 (untuk pengamatan waveform)
    output wire [3:0] z         // Z4 = botol, Z3Z2Z1 = kembalian (x Rp1.000)
);

    reg y4, y3, y2, y1;         // keluaran 4 D-FF (state sekarang)
    wire w2 = w[1];
    wire w1 = w[0];

    // Rangkaian kombinasional kiri (next state = masukan D tiap FF)
    wire Y4 = (y1 & y3) | (y2 & y3) | (~y4 & y2 & y1 & w2 & w1) | (y4 & ~y3 & ~y2 & ~y1);
    wire Y3 = (y4 & ~y3 & ~y2 & ~y1) | (~y4 & ~y3 & ~y1 & w2 & w1) | (~y4 & ~y3 & ~y2 & w2 & w1) | (~y4 & ~y3 & y2 & ~w1 & w2) | (~y4 & ~y3 & y2 & y1 & ~w2 & w1);
    wire Y2 = (y3 & y2) | (~y4 & y2 & ~y1 & w1) | (~y4 & y2 & ~w2 & ~w1) | (~y4 & ~y3 & ~y2 & y1 & w1) | (~y4 & ~y3 & ~y2 & w2 & ~w1);
    wire Y1 = (y3 & y1) | (~y4 & y1 & ~w1) | (~y4 & ~y3 & ~y1 & w1);

    // Rangkaian kombinasional kanan (output Moore: hanya bergantung state)
    wire Z4 = (~y4 & y3) | (y4 & ~y3 & ~y2 & ~y1);
    wire Z3 = y4 & y3;
    wire Z2 = y4 & y2;
    wire Z1 = y4 & y1;

    // 4 buah D flip-flop
    always @(posedge clk or posedge rst) begin
        if (rst) {y4, y3, y2, y1} <= 4'b0000;
        else     {y4, y3, y2, y1} <= {Y4, Y3, Y2, Y1};
    end

    assign state = {y4, y3, y2, y1};
    assign z     = {Z4, Z3, Z2, Z1};

endmodule
```

## Testbench dan skenario pengujian

Testbench membangkitkan clock berperiode 10 ns, melepas reset pada 20 ns, lalu menjalankan tujuh skenario pada Tabel 9. Ketujuh skenario dipilih agar semua state botol dan kembalian (B0 sampai B4, C1 sampai C4) terlewati, termasuk uang pas, jeda tanpa uang, dan semua pecahan. Pada tiap skenario testbench memeriksa sendiri empat hal: botol keluar tepat satu kali, botol keluar sebelum kembalian, jumlah kembalian benar, dan mesin kembali ke S0. Hasilnya dicetak sebagai PASS atau FAIL, jadi tidak perlu diperiksa manual dari gelombang.

<p class="table-label">Tabel 9 — Skenario pengujian</p>

| Skenario | Uang yang dimasukkan | Total (Rp) | Hasil yang diharapkan |
| --- | --- | --- | --- |
| A | Rp2.000 + Rp2.000 | 4.000 | Botol, tanpa kembalian |
| B | Rp5.000 | 5.000 | Botol, kembalian Rp1.000 |
| C | Rp1.000, jeda 2 clock, Rp1.000, Rp5.000 | 7.000 | Botol, kembalian Rp3.000 |
| D | Rp1.000 + Rp2.000 + Rp5.000 | 8.000 | Botol, kembalian Rp4.000 |
| E | Rp1.000 empat kali | 4.000 | Botol, tanpa kembalian |
| F | Rp1.000 + Rp2.000 + Rp2.000 | 5.000 | Botol, kembalian Rp1.000 |
| G | Rp1.000 + Rp5.000 | 6.000 | Botol, kembalian Rp2.000 |

```verilog
`timescale 1ns/1ps

module tb;
    reg  clk = 0, rst = 1;
    reg  [1:0] w = 2'b00;
    wire [3:0] state, z;

    vending_moore dut (.clk(clk), .rst(rst), .w(w), .state(state), .z(z));

    always #5 clk = ~clk;  // periode 10 ns

    initial begin
        $dumpfile("dump.vcd");
        $dumpvars(0, tb);
    end

    function [15:0] nama;  // nama state untuk log
        input [3:0] s;
        case (s)
            4'b0000: nama = "S0";
            4'b0001: nama = "S1";
            4'b0010: nama = "S2";
            4'b0011: nama = "S3";
            4'b0100: nama = "B0";
            4'b0101: nama = "B1";
            4'b0110: nama = "B2";
            4'b0111: nama = "B3";
            4'b1000: nama = "B4";
            4'b1001: nama = "C1";
            4'b1010: nama = "C2";
            4'b1011: nama = "C3";
            4'b1100: nama = "C4";
            default: nama = "??";
        endcase
    endfunction

    // log tiap tepi naik clock: input dan state SEBELUM berpindah
    always @(posedge clk)
        if (!rst) $display("%4d ns | w=%b | state=%b (%s) | Z4Z3Z2Z1=%b", $time, w, state, nama(state), z);

    // penghitung untuk pemeriksaan otomatis
    integer botol_cnt, kemb;
    reg urutan_salah;

    always @(posedge clk)
        if (!rst) begin
            if (z[3]) botol_cnt = botol_cnt + 1;
            if (z[2:0] != 0) begin
                kemb = kemb + z[2:0];
                if (botol_cnt == 0) urutan_salah = 1;  // kembalian sebelum botol
            end
        end

    task mulai(input [8*64-1:0] judul);
        begin
            botol_cnt = 0;
            kemb = 0;
            urutan_salah = 0;
            $display("---- %0s ----", judul);
        end
    endtask

    task coin(input [1:0] v);  // 1 koin/uang selama 1 clock
        begin
            @(negedge clk) w = v;
        end
    endtask

    task idle(input integer n);
        begin
            repeat (n) @(negedge clk) w = 2'b00;
        end
    endtask

    task cek(input integer kemb_harap);
        begin
            if (botol_cnt == 1 && kemb == kemb_harap && !urutan_salah && state == 4'b0000)
                $display(">> PASS: botol 1x, kembalian Rp%0d, urutan benar, kembali ke S0", kemb*1000);
            else
                $display(">> FAIL: botol=%0d kembalian=%0d urutan_salah=%0b state=%b", botol_cnt, kemb, urutan_salah, state);
        end
    endtask

    initial begin
        repeat (2) @(negedge clk);
        rst = 0;  // lepas reset
        idle(2);

        mulai("A: 2000 + 2000 (pas, tanpa kembalian)");
        coin(2'b10); coin(2'b10); idle(5); cek(0);

        mulai("B: 5000 (kembalian 1000)");
        coin(2'b11); idle(5); cek(1);

        mulai("C: 1000, tunggu, 1000, 5000 (kembalian 3000)");
        coin(2'b01); idle(2); coin(2'b01); coin(2'b11); idle(5); cek(3);

        mulai("D: 1000 + 2000 + 5000 (kembalian 4000)");
        coin(2'b01); coin(2'b10); coin(2'b11); idle(5); cek(4);

        mulai("E: 1000 x4 (pas, tanpa kembalian)");
        coin(2'b01); coin(2'b01); coin(2'b01); coin(2'b01); idle(5); cek(0);

        mulai("F: 1000 + 2000 + 2000 (kembalian 1000)");
        coin(2'b01); coin(2'b10); coin(2'b10); idle(5); cek(1);

        mulai("G: 1000 + 5000 (kembalian 2000)");
        coin(2'b01); coin(2'b11); idle(5); cek(2);

        $display("==== simulasi selesai ====");
        $finish;
    end
endmodule
```

## Apa yang paling sulit

Bagian tersulit bukanlah peta Karnaugh, melainkan memutuskan berapa banyak state yang benar-benar dibutuhkan. Kalau botol dan kembalian boleh keluar bersamaan, mesin ini mungkin cukup dengan sembilan state. Ketentuan "botol dulu" memaksa kembalian dititipkan di state botol, dan sifat Moore memaksa tiap nilai kembalian punya state keluaran sendiri. Setelah diagramnya benar, sisa pekerjaan menjadi mekanis: mengurutkan kode, menghitung minterm, lalu membaca hasil solver.

Hal kedua yang terasa adalah betapa besar pengaruh _don't care_. Dari 16 kode yang tersedia, tiga tidak dipakai. Dengan membiarkannya sebagai d, persamaan Y menyusut cukup banyak karena kelompok di peta Karnaugh bisa melebar melewati baris-baris kosong itu. Namun keputusan ini juga menyisakan pertanyaan yang tidak kami selesaikan: kalau rangkaian benar-benar masuk ke kode 1101, 1110, atau 1111, keluarannya tidak didefinisikan. Untuk tugas kuliah itu wajar. Untuk rangkaian yang dipakai orang, tiga kode itu sebaiknya diberi jalur pemulihan ke S0.

Rancangan ini kemudian diimplementasikan dalam Verilog di EDA Playground dan diuji dengan testbench yang memeriksa tujuh skenario secara otomatis. Kode modul dan testbench-nya ada di dua bagian sebelumnya, lengkap dengan tabel skenario yang dijalankan.

## Penutup

Vending machine Rp4.000 ini kecil di permukaan: satu tombol, satu botol, tiga pecahan uang. Di dalamnya ada 13 state, 16 kode, empat flip-flop, dan delapan fungsi Boolean yang harus konsisten satu sama lain. Yang membuatnya layak dikerjakan justru ketentuan urutannya. Mengubah satu kalimat spesifikasi, "botol dulu baru kembalian", mengubah jumlah state, isi tabel, dan bentuk persamaan secara keseluruhan.

Tugas ini dikerjakan bersama Rakyan Bhumi Nagari dan Radhitya Kurnia Asmara untuk mata kuliah Sistem Digital Lanjut, Teknik Komputer, Universitas Diponegoro.

## Temukan saya di LinkedIn dan Instagram!

- [LinkedIn — Muhammad Yusuf Sintara](https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/)
- [Instagram — @keinan_2117](https://www.instagram.com/keinan_2117/)
