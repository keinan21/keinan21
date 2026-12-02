---
title: 'Empat aplikasi untuk satu acara: pelajaran UX dari 10 mahasiswa di Semarang'
description: 'Studi kasus riset pengguna November 2026 tentang friksi alur pendaftaran digital, dan bagaimana empat langkah terpisah seharusnya cukup sekali klik.'
dek: 'Studi kasus riset UX, November 2026'
pubDate: 2026-11-25
tags: ['riset', 'ux', 'luma']
lang: 'id'
draft: false
---

<figure>
  <img src="/images/blog/luma-cover.webp" alt="Sampul artikel: tulisan “Luma UX Research” di atas latar putih bertekstur, oleh Muhammad Yusuf Sintara." width="1375" height="772" />
</figure>

## PENDAHULUAN

Hi, saya Muhammad Yusuf Sintara. Saya software AI engineer yang sedang menempuh kuliah Teknik Komputer di Universitas Diponegoro. Ini artikel pertama saya di Medium sekaligus portofolio riset UX pertama yang saya tulis di sini, jadi mohon maaf bila ada kekurangan. Riset ini adalah kerja Kelompok 2 untuk tugas kedua mata kuliah Interaksi Manusia dan Komputer. Semoga riset ini memberi Anda wawasan yang berguna. Selamat membaca!

## GAMBARAN UMUM

Untuk menghadiri satu acara di Semarang, mahasiswa yang kami wawancarai harus berpindah-pindah di empat aplikasi sekaligus: Instagram untuk mencari informasi, Google Form untuk mendaftar, aplikasi perbankan untuk membayar, dan WhatsApp untuk mengirim bukti transfer. Semuanya ditutup dengan satu refleks wajib: mengambil tangkapan layar (screenshot) di setiap tahap, berjaga-jaga jika tiket QR gagal dimuat saat di pintu masuk.

Padahal, Luma (luma.com) sudah meringkas seluruh alur tersebut dalam satu platform, mulai dari pencarian acara, registrasi, pembayaran, pengingat, hingga tiket QR. Meski populer di kalangan komunitas teknologi global, adopsinya di Semarang masih sangat rendah. Dari enam responden non-pengguna yang kami temui, empat di antaranya belum pernah mencoba Luma, dan tiga bahkan belum pernah mendengar namanya.

Produk yang bagus sekalipun bisa luput dari pandangan orang-orang yang paling membutuhkannya. Kesenjangan inilah yang kami telusuri sepanjang November 2026.

## Mengenal Luma dan kompetitornya

Sebelum menemui pengguna, kami mempelajari produknya terlebih dahulu. Luma (luma.com) didirikan pada 2020 oleh Dan Liu dan Victor Pontis. Berawal dari inisiatif sederhana untuk membantu seorang teman memindahkan kelas yoganya ke ranah daring saat pandemi, Luma berkembang menjadi platform acara virtual maupun tatap muka yang dilengkapi fitur penjualan tiket, kalender komunitas, dan aplikasi seluler. Pembuatan acara di Luma tidak dipungut biaya, sementara penjualan tiket berbayar dikenakan potongan 5% pada paket Free atau 0% pada paket Plus, ditambah biaya pemrosesan pembayaran (merujuk pada luma.com/pricing saat tulisan ini dibuat; biaya dan fitur dapat berubah sewaktu-waktu).

<figure>
  <img src="/images/blog/luma-brand.webp" alt="Halaman utama Luma dengan tulisan “Delightful events start here” dan ilustrasi ikon acara." width="1400" height="733" loading="lazy" />
  <figcaption>sumber : <a href="https://startups.gallery/companies/luma">https://startups.gallery/companies/luma</a></figcaption>
</figure>

Kami kemudian membandingkan Luma dengan sejumlah platform dan alat yang lebih akrab bagi pengguna di Indonesia:

<figure>
  <img src="/images/blog/luma-perbandingan.webp" alt="Tabel perbandingan Luma dengan Eventbrite, Loket.com, Instagram, Google Form, dan WhatsApp." width="1400" height="556" loading="lazy" />
  <figcaption>Sumber: luma.com, luma.com/pricing, dan help.luma.com (termasuk artikel perbandingan resmi Luma vs. Eventbrite), sedangkan data pada kolom Instagram merujuk pada hasil wawancara kami.</figcaption>
</figure>

Instagram sengaja kami sertakan dalam perbandingan ini meskipun bukan platform manajemen acara. Berdasarkan wawancara, Instagram adalah kanal utama tempat mahasiswa benar-benar menemukan informasi acara. Celah antara proses “menemukan” dan “mendaftar” inilah yang akan kami bedah lebih dalam pada bagian temuan.

Selain itu, terdapat satu kendala krusial dalam konteks pasar Indonesia. Pembayaran tiket di Luma hanya mendukung kartu kredit, Apple Pay, dan Google Pay. Sementara itu, opsi pembayaran regionalnya (seperti iDEAL, Konbini, atau PayNow) tidak berlaku di Indonesia, dan Stripe sebagai pemroses pembayaran utamanya pun memiliki keterbatasan akses di sini. Catatan ini menjadi kunci penting yang akan terlihat jelas dampaknya pada temuan terkait pembayaran nanti.

## Memvalidasi masalah ke pengguna: layakkah dipecahkan?

Meskipun masalahnya terasa jelas bagi kami, kami tidak bisa langsung percaya pada asumsi sendiri. Karena itu kami menyusun rencana riset dan memvalidasi masalah itu langsung kepada orang yang mengalaminya: mahasiswa di Semarang yang mencari, mendaftar, membayar, dan menghadiri event, baik lewat platform khusus maupun lewat alur manual Google Form, Instagram, dan WhatsApp.

## PERENCANAAN RISET

## 1. Tujuan

> Tujuan utama riset ini adalah memahami pengalaman mahasiswa di Semarang dalam mengikuti event, dari menemukan event sampai check-in, baik di platform yang mereka pakai sehari-hari maupun di Luma.

Agar tujuan itu terjawab, kami perlu mengetahui cara mahasiswa mencari event, pain point yang mereka alami di setiap tahap, kebutuhan yang belum terpenuhi, ekspektasi dan persepsi mereka terhadap platform event termasuk Luma, perbedaan pengalaman antara platform tiket khusus dan alur manual, serta perbandingan antarplatform tiket khusus itu sendiri.

## 2. Metodologi

Kami memakai metode kualitatif, yaitu wawancara mendalam semi-terstruktur. Lewat percakapan intensif dengan pengguna, metode ini menangkap perilaku, alasan di baliknya, dan emosi yang tidak tertangkap kuesioner.

## 3. Spesifikasi responden

Responden disaring menggunakan kuesioner profil dengan pembagian kuota ke dalam dua kelompok. Kelompok pertama terdiri dari mahasiswa yang pernah menggunakan platform acara khusus seperti Luma atau Loket.com. Sementara itu, kelompok kedua merupakan mahasiswa yang terbiasa mencari informasi acara melalui Instagram dan mendaftar lewat Google Form.

Untuk menjaga relevansi data, kuesioner penyaringan menetapkan sejumlah kriteria: berusia minimal 18 tahun, berdomisili di Pulau Jawa, pernah mendaftar setidaknya satu acara daring dalam enam bulan terakhir, tidak bekerja di event organizer maupun penyedia platform acara, serta bersedia diwawancarai dan direkam videonya. Peserta yang tidak dapat menyebutkan nama acara spesifik dari riwayat pendaftaran mereka langsung kami eliminasi.

Dari proses tersebut, terpilih sepuluh mahasiswa Teknik Komputer di Semarang berusia 19–20 tahun, yang terbagi atas empat orang dari kelompok pertama dan enam orang dari kelompok kedua. Tujuh di antaranya tercatat pernah menghadiri acara berbayar dalam kurun waktu enam bulan terakhir.

## 4. Area informasi kunci

Area informasi kunci merupakan cakupan topik utama yang menjadi landasan penyusunan panduan pertanyaan wawancara kami:

- **Profil pengguna:** Latar belakang serta kebiasaan umum dalam mengikuti acara.
- **Perilaku pengguna platform khusus:** Pola penggunaan Luma dan Loket.com.
- **Perilaku pengguna jalur alternatif:** Kebiasaan pengguna platform non-khusus (seperti Instagram dan Google Form), termasuk sejauh mana pengetahuan mereka tentang Luma serta alasan belum menggunakannya.

## 5. Menyusun pedoman wawancara

Panduan diskusi kami susun setelah rencana riset rampung. Alurnya dibagi menjadi empat bagian utama:

- Pengantar dan pemanasan termasuk penyampaian izin perekaman sesi.
- Pendalaman keseharian menggali rutinitas serta kebiasaan responden dalam mengikuti acara.
- Perjalanan pengguna (user journey) menggunakan dua set pertanyaan berbeda sesuai kelompok responden yaitu satu set untuk pengguna Luma dan Loket.com, serta satu set lainnya untuk pengguna Instagram dan Google Form.
- Penutup berupa rangkuman singkat dan konfirmasi akhir.

Secara keseluruhan, terdapat 24 pertanyaan yang terdiri atas 5 pertanyaan seputar kebiasaan harian dan 19 pertanyaan mengenai pengalaman menggunakan platform.

## 6. Melaksanakan wawancara

Proses dimulai dengan menyebarkan kuesioner penyaringan, lalu menjadwalkan sesi bersama para responden yang lolos kriteria. Wawancara dilakukan secara daring melalui Google Meet maupun tatap muka, menyesuaikan kenyamanan masing-masing peserta. Atas persetujuan responden, seluruh sesi direkam agar tim dapat meninjau ulang jawaban mereka secara akurat pada tahap analisis. Setiap sesi berdurasi 15 hingga 21 menit dan dipandu oleh dua anggota tim yang bertugas sebagai moderator serta notulis. Seluruh responden berhasil menjawab ke-24 pertanyaan yang diajukan, dan seluruh hasilnya langsung kami dokumentasikan ke dalam lembar kerja (spreadsheet) untuk dianalisis lebih lanjut.

## Finding Insights

Guna menyaring wawasan dari 24 jawaban tiap responden, kami menggunakan tiga kerangka analisis: affinity diagram, user persona, dan customer journey map.

## - DIAGRAM AFINITAS -

Kami memilih diagram afinitas karena teknik ini mengungkap pola yang tersembunyi lewat pengelompokan temuan berbasis bahasa. Seluruh jawaban kami kodekan dan kelompokkan menjadi 57 temuan: 19 pain point, 13 perilaku, 16 persepsi, 7 kebutuhan, dan 2 ekspektasi.

<figure>
  <img src="/images/blog/luma-afinitas.webp" alt="Diagram afinitas di FigJam yang mengelompokkan 57 temuan ke dalam pain point, perilaku, persepsi, kebutuhan, dan ekspektasi." width="1400" height="1251" loading="lazy" />
  <figcaption>Diagram afinitas di FigJam yang mengelompokkan 57 temuan ke dalam pain point, perilaku, persepsi, kebutuhan, dan ekspektasi.</figcaption>
</figure>

Dari hasil pengelompokan tersebut, muncul enam pola utama:

- **Cara menemukan acara** Informasi acara hampir selalu bermula dari Instagram; platform tiket baru dibuka setelah pengguna melihat promosinya di sana. Salah satu responden juga menyoroti kelemahan Instagram yang tidak bisa menyaring mana acara yang masih buka dan mana yang sudah lewat.
- **Registrasi dan persetujuan** Isian wajib pada Google Form kerap membingungkan sehingga peserta harus bertanya ulang kepada panitia. Dalam satu kasus, pemindaian kode QR di poster justru mengarahkan pengguna ke situs penuh iklan. Selain itu, panitia masih memverifikasi data pendaftar secara manual menggunakan spreadsheet.
- **Pembayaran** Dua responden menyebutkan bahwa QRIS menjadi pilihan utama karena bebas biaya admin dan nominalnya selalu pas. Namun, karena pembayaran ditransfer langsung ke rekening panitia, peserta tetap harus mengunggah bukti transfer dan menunggu pengecekan manual.
- **Tiket dan check-in** Proses check-in di lokasi umumnya berjalan lancar menurut beberapa responden. Meski begitu, kekhawatiran soal sinyal yang lemah membuat mereka selalu menyimpan tangkapan layar (screenshot) tiket. Celah lainnya, tiket masih berisiko dipindahtangankan karena panitia tidak memeriksa kesesuaian nama pemilik tiket.
- **Pengingat acara** Karena tidak ada notifikasi otomatis, peserta yang mendaftar lewat Google Form harus mengandalkan cara sendiri, mulai dari mencatat di Google Calendar, mengirim pesan ke diri sendiri di WhatsApp, hingga sekadar mengandalkan ingatan.
- **Persepsi terhadap Luma** Di mata responden yang sudah mengenalnya, Luma dinilai modern dan bersih, cepat serta bebas iklan, dan praktis karena menyatukan seluruh tahapan acara di satu tempat.

## - PERSONA PENGGUNA -

Berdasarkan temuan, kami menyusun dua persona untuk mewakili dua dunia yang berbeda di dalam data kami.

<figure>
  <img src="/images/blog/luma-persona-raka.webp" alt="Kartu persona Raka Pradana berisi profil, goals, behaviors, pain points, dan needs." width="1400" height="1048" loading="lazy" />
  <figcaption>Kartu persona Raka Pradana, 20 tahun, mahasiswa Teknik Komputer dan devops engineer paruh waktu, pengguna Luma aktif.</figcaption>
</figure>

Raka Pradana (20 tahun) adalah mahasiswa Teknik Komputer di Semarang yang bekerja paruh waktu sebagai DevOps engineer. Ia aktif mengikuti lomba Capture The Flag (CTF) dan hackathon untuk mengasah keterampilan, serta biasa menemukan acara melalui fitur kategori Luma, kalender komunitas, maupun tautan di grup diskusi. Baginya, proses pendaftaran di Luma sangat cepat karena sistem otomatis mengingat profilnya. Namun, ada beberapa hal yang masih menghambat pengalamannya: ketiadaan fitur pencarian kata kunci (hanya tersedia filter kategori), pembayaran yang masih bergantung pada kartu Visa atau Mastercard, surel undangan yang sesekali terkirim bersama catatan draf di dalamnya, serta tiket QR yang lambat dimuat saat sinyal di pintu masuk lemah.

<figure>
  <img src="/images/blog/luma-persona-bagas.webp" alt="Kartu persona Bagas Prakoso berisi profil, goals, behaviors, pain points, dan needs." width="1400" height="1048" loading="lazy" />
  <figcaption>Kartu persona Bagas Prakoso, 20 tahun, mahasiswa sekaligus panitia event, mendaftar lewat Google Form, Instagram, dan myticket, belum pernah memakai Luma.</figcaption>
</figure>

Bagas Prakoso (20 tahun), juga mahasiswa di Semarang, memegang dua peran sekaligus sebagai peserta dan panitia acara. Ia belum pernah memakai Luma dan sehari-hari mengandalkan Instagram, Google Form, serta myticket. Sebagai peserta, ia terbiasa membayar lewat QR atau transfer bank; sementara sebagai panitia, ia harus memverifikasi bukti pembayaran satu per satu di spreadsheet. Hal-hal yang paling mengganggunya meliputi kolom wajib Google Form yang membingungkan, keharusan mengisi ulang data saat registrasi ulang di lokasi padahal sudah mendaftar secara daring, serta tautan acara yang keasliannya sulit dipastikan.

Kontras keduanya adalah temuan tersendiri: masalah Raka soal produk, masalah Bagas soal proses yang sebenarnya sudah dijawab Luma. Persoalannya satu: Bagas tidak tahu Luma ada.

## - CUSTOMER JOURNEY MAP (CJM) -

Customer journey map membantu kami melihat pergeseran emosi, pain point, dan peluang di sepanjang perjalanan. Kami membagi perjalanan mengikuti event menjadi enam tahap: menemukan event, registrasi dan persetujuan, pembayaran, pengingat dan persiapan, tiket dan check-in, serta pasca-event termasuk event berulang.

<figure>
  <img src="/images/blog/luma-journey.webp" alt="Customer journey map mengikuti event di Luma dengan enam tahap dan kurva emosi dari +2 sampai -2." width="1400" height="1053" loading="lazy" />
  <figcaption>Customer journey map mengikuti event di Luma dengan enam tahap dan kurva emosi dari +2 sampai -2.</figcaption>
</figure>

Kurva emosinya langsung bercerita dalam sekali pandang. Grafik dimulai dari titik tinggi karena berburu acara memang menjadi fase yang menyenangkan, meski diwarnai rasa penasaran sekaligus waswas seperti, “Kuota masih ada gak ya?” atau “Ini acara resmi atau bukan?” Kurva kemudian menurun pada tahap registrasi dan persetujuan (“Kok statusnya masih ‘Menunggu Persetujuan’?”, “Berapa lama lagi di-approve?”), lalu bertahan datar di fase pembayaran (“QRIS-nya keburu kedaluwarsa gak?”, “Kartu debitku diterima gak ya?”). Grafik kembali menanjak pada tahap pengingat dan persiapan, mencapai puncaknya saat proses tiket dan check-in yang memang berjalan lancar, lalu kembali turun setelah acara usai dengan pertanyaan seperti, “Harus daftar ulang lagi?”

Menariknya, titik-titik terendah pada kurva ini selaras dengan sebaran pain point yang kami temukan: tahap registrasi menyumbang 8 dari 19 pain point, diikuti pembayaran (4), check-in (3), pencarian acara (2), dan pengingat (2). Sementara itu, aspek tiket dan acara berulang mencatat nol pain point; kendala pada kedua area ini justru muncul dalam bentuk kebutuhan fitur baru, seperti tiket terusan (series pass) dan kanal jual ulang (resale) tiket resmi.

## TEMUAN UTAMA

Berdasarkan diagram afinitas, persona, dan customer journey map, berikut wawasan kunci dari pengalaman yang sudah lama mereka alami.

## Instagram adalah lobi semua event

Penyelenggara hampir selalu mempromosikan acara di Instagram, sementara platform tiket (luma maupun gform) baru dikunjungi setelah informasinya sampai ke tangan calon peserta. Responden juga mencatat bahwa Instagram tidak bisa menyaring mana acara yang sudah lewat. Pola ini sebenarnya membuka peluang besar bagi Luma untuk menjadi destinasi utama tempat orang mencari acara sejak awal.

## Registrasi adalah titik patahnya

Sebanyak 8 dari 19 pain point menumpuk di tahap ini. Pada Google Form, kolom isian wajib sering kali membingungkan hingga peserta harus bertanya langsung ke panitia. Dalam satu kasus, pemindaian kode QR di poster malah mengarah ke situs penuh iklan, sementara panitia masih memverifikasi pembayaran secara manual di spreadsheet. Di sisi lain, formulir Loket.com yang berlapis juga kerap menyulitkan penggunanya. Pengalaman di Luma terasa jauh berbeda, seperti yang diceritakan salah satu penggunanya:

> “Cuma tinggal satu kali klik, dia bisa langsung ke-save.”

## QRIS menang, transfer manual menyita waktu

Responden lebih memilih QRIS karena bebas biaya admin dan nominalnya langsung pas. Sebaliknya, membayar langsung ke rekening panitia mengharuskan peserta mengunggah bukti transfer lalu menunggu pengecekan manual. Ketika pembayaran QRIS gagal, mereka terpaksa berpindah ke aplikasi lain dan menanggung biaya tambahan. Pengguna Loket.com juga sempat mengeluhkan status pembayaran yang menggantung serta kode QRIS yang keburu kedaluwarsa sebelum transaksi selesai.

## Tiket dengan QR sudah bagus

Proses check-in di lokasi pada dasarnya berjalan lancar menurut beberapa responden. Namun, sinyal yang melemah di keramaian membuat mereka wajib menyimpan tangkapan layar (screenshot) tiket di galeri ponsel. Selain itu, tiket masih rawan dipindahtangankan karena tidak ada pemeriksaan kesesuaian nama, dan satu responden bahkan diminta menulis ulang datanya di lokasi padahal sudah mendaftar secara daring.

## Fitur yang paling ditunggu: pengingat otomatis

Peserta yang mendaftar lewat Google Form harus mengatur pengingat jadwalnya secara mandiri, baik melalui Google Calendar, pesan pribadi di WhatsApp, maupun sekadar mengandalkan ingatan. Padahal, Luma sebenarnya sudah memiliki fitur Add to Calendar dan sistem pengingat yang rapi. Kebutuhan berikutnya yang turut muncul adalah integrasi peta dan rute menuju lokasi acara.

## Kepercayaan tumbuh dari informasi yang jujur dan terlihat

Responden mengharapkan pembaruan sisa kuota dan tenggat waktu secara langsung (real-time), status persetujuan yang transparan, serta tautan resmi yang terverifikasi, mengingat kode QR yang beredar di Instagram rawan dipalsukan. Luma pun sempat tersandung di aspek kredibilitas ini ketika sebuah surel undangan terkirim dengan catatan draf yang masih tertinggal di dalamnya.

## Semua orang suka Luma, tetapi sedikit yang tahu Luma ada

Para penggunanya menilai Luma tampil modern dan bersih, cepat serta bebas iklan, sekaligus praktis karena menyatukan seluruh kebutuhan acara dalam satu tempat. Namun, dari enam responden jalur Google Form, empat di antaranya belum pernah memakai Luma, tiga bahkan belum pernah mendengar namanya, satu sempat mencoba lalu berhenti, dan satu lagi mengira Luma adalah layanan pemendek tautan (URL shortener).

## Dua kebutuhan yang belum terjawab: kelas rutin dan tiket batal

Mahasiswa masih harus mendaftar ulang di setiap sesi untuk kelas atau acara rutin, padahal fitur Calendar Subscribe sebenarnya sudah tersedia di Luma. Sementara itu, ketika berhalangan hadir, tiket yang batal dipakai terpaksa dijual sendiri antarpeserta secara informal. Kedua situasi ini menantikan solusi fitur resmi berupa tiket terusan (series pass) serta mekanisme jual ulang (resale) atau pengembalian dana (refund).

## REKOMENDASI

## 1. Jadikan Luma tempat pertama mencari acara

- **Fitur pencarian dan filter** Tambahkan kolom pencarian berbasis kata kunci beserta filter tanggal dan kategori.
- **Informasi ketersediaan yang jelas** Tampilkan status pendaftaran (buka atau tutup) serta sisa kuota langsung di halaman depan acara.
- **Integrasi dengan Instagram** Sediakan tautan langsung dari unggahan Instagram yang mengarah mulus ke halaman pendaftaran acara di Luma.

## 2. Perbaiki titik patah di tahap registrasi

- **Transparansi status** Tampilkan status persetujuan pendaftaran beserta estimasi waktu konfirmasinya.
- **Persetujuan otomatis** Terapkan persetujuan instan (auto-approve) untuk acara gratis agar peserta tidak perlu menunggu lama.
- **Validasi templat undangan** Tambahkan sistem pengecekan otomatis sebelum surel dikirim supaya catatan draf tidak ikut terkirim ke peserta.
- **Formulir satu halaman** Satukan alur pengisian data dalam satu halaman ringkas dan manfaatkan data profil tersimpan untuk pengisian otomatis (autofill).

## 3. Selaraskan pembayaran dengan kebiasaan lokal

- **Metode pembayaran lokal** Integrasikan QRIS, dompet digital lokal, serta virtual account bank nasional.
- **Kendali transaksi QRIS** Tambahkan penghitung waktu mundur (timer) pada kode QR beserta status transaksi dan tombol coba lagi jika pembayaran gagal.
- **Transparansi biaya** Rincikan biaya layanan sejak awal dan beri label yang tegas untuk acara gratis.

## 4. Perkuat pengalaman check-in di lokasi

- **Akses tiket luring (offline)** Dukung penyimpanan tiket ke dompet digital (Apple/Google Wallet) agar kode QR tetap bisa dibuka tanpa koneksi internet.
- **Keamanan tiket personal** Jadikan kode QR bersifat personal dan dilengkapi validasi identitas untuk mencegah tiket dipindahtangankan sembarangan.
- **Pusat informasi lokasi** Satukan seluruh panduan check-in di halaman acara, lengkap dengan integrasi peta dan rute menuju lokasi.

## 5. Pusatkan sistem pengingat

- **Satu kotak masuk terpadu** Gantikan pengingat yang tercecer di surel, kalender, dan WhatsApp dengan satu pusat notifikasi di dalam aplikasi.
- **Pengingat berkala** Kirim notifikasi otomatis pada H-3 dan H-1 sebelum acara dimulai.
- **Sinkronisasi fleksibel** Aktifkan sinkronisasi kalender otomatis sekaligus sediakan opsi pengingat via WhatsApp atau surel sesuai preferensi pengguna.

## 6. Bangun kepercayaan lewat informasi yang transparan

- **Pembaruan waktu nyata (real-time)** Pastikan sisa kuota dan tenggat pendaftaran selalu terbarui secara otomatis.
- **Kejelasan status** Tampilkan indikator status persetujuan yang mudah dipahami peserta.
- **Verifikasi keaslian** Beri tanda khusus pada tautan acara yang resmi terverifikasi, serta pastikan templat undangan bebas dari kesalahan redaksional sebelum terkirim.

## 7. Kenalkan Luma kepada calon pengguna baru

- **Pendekatan komunitas** Bangun kehadiran aktif di lingkungan dan komunitas kampus.
- **Orientasi pengguna baru (onboarding)** Rancang layar awal yang langsung menjelaskan fungsi utama Luma begitu pengguna pertama kali membukanya.
- **Efek jaringan penyelenggara** Dorong lebih banyak penyelenggara acara lokal memakai Luma agar tautan resminya semakin sering beredar dan dikenal mahasiswa.

## 8. Jawab kebutuhan acara rutin dan tiket batal

- **Dukungan kelas berulang** Sediakan fitur paket tiket terusan (series pass) untuk kelas atau kegiatan rutin, serta dorong pemanfaatan fitur Calendar Subscribe.
- **Solusi tiket batal** Bangun mekanisme resmi untuk menjual ulang (resale) atau mengajukan pengembalian dana (refund) bagi peserta yang berhalangan hadir.

## LAMPIRAN DAN TERIMA KASIH

Pertama, terima kasih sebesar-besarnya kepada sepuluh responden yang telah bersedia meluangkan waktu di sela padatnya jadwal perkuliahan untuk berbagi cerita dan pengalaman mereka. Kedua, apresiasi untuk rekan-rekan Kelompok 2 mata kuliah Interaksi Manusia dan Komputer (IMK) Universitas Diponegoro atas kerja samanya dalam memoderasi dan mencatat jalannya seluruh sesi wawancara: Rafly, Rais, Radhitya, dan Rakyan.

Seluruh artefak riset dan hasil analisis lengkapnya dapat diakses melalui tautan Figma berikut:

- [Customer Journey Map + User Persona](https://www.figma.com/design/HktmD0GuI4K9s3fJBJhx6Y/IMK-Luma-%E2%80%94-CJM---User-Persona?node-id=63-773&m=dev)
- [Papan riset (FigJam)](https://www.figma.com/board/SB1C6AskoRJVZbG2ZYuUdJ/IMK-Kelompok-2?node-id=0-1&p=f&t=arU6VkVqzLn9QnIp-0)

## YANG KAMI PELAJARI

Dari proses riset ini, kami belajar bahwa kendala yang tampak sepele di permukaan, seperti sekadar urusan mendaftar acara yang terasa ribet, ternyata membentuk pola yang konsisten di dua kelompok responden berbeda: Instagram sebagai lobi utama, verifikasi pembayaran manual sebagai penghambat, dan pengingat jadwal yang tercecer sebagai kebiasaan sehari-hari.

Kami menyadari sepenuhnya keterbatasan riset ini. Datanya bersumber dari sepuluh responden di satu kota, berasal dari satu populasi mahasiswa, dan mengandalkan pelaporan mandiri (self-reported). Proyek ini memang berangkat dari tugas kuliah, bukan studi pasar berskala luas. Namun, ketika dua kelompok pengguna yang berbeda terus menabrak dinding masalah yang sama, artinya dinding itu memang nyata.

Jika seluruh temuan riset ini harus diringkas menjadi satu baris kalimat, kami memilih ucapan salah seorang responden:

> “Kenapa kita udah daftar online tapi harus registrasi ulang di panitia?”

Terima kasih sudah membaca tulisan ini sampai akhir. Kami sadar kajian ini masih sangat terbuka untuk diperdalam. Jika Anda punya saran, koreksi terhadap pembacaan data kami, atau pernah mengalami hal serupa saat mengikuti acara, silakan bagikan di kolom komentar. Kami sangat menghargai setiap masukan.

## Temukan saya di LinkedIn dan Instagram!

- [LinkedIn — Muhammad Yusuf Sintara](https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/)
- [Instagram — @keinan_2117](https://www.instagram.com/keinan_2117/)
