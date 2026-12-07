# Menggabungkan senter, kesaksian pelanggan, dan sebungkus kerupuk untuk menukar kunci gembok dari seekor kucing — point-and-click

**WARUNG MALAM — Kunci yang Hilang.** Malam penutupan di Warung Makmur: Pak Tono harus mengunci warung sebelum Bu Sari pulang, tapi kunci gemboknya hilang. Kamu adalah Raka, keponakannya. Jelajahi warung, bicara dengan semua orang, periksa setiap sudut — dan berundinglah dengan Kiko, kucing warung yang hobi menyembunyikan benda berkilau.

[![Warung Malam di make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Peringkat](https://make.fun/badge/best-point-and-click-game-20261206-2000/0xidan/warung-malam/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Hadiah](https://make.fun/badge/best-point-and-click-game-20261206-2000/0xidan/warung-malam/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## Isi permainan (dihitung dari sumbernya)

- **1 arena** warung malam yang digambar prosedural di canvas (tenda lorik, lampu gantung berayun, papan nama, bulan dan bintang) **+ 1 tampilan close-up** etalase dengan sorotan senter yang mengikuti kursor.
- **11 hotspot** yang bisa diklik: pintu & gembok, radio tua, rak kayu, kalender, laci kasir, etalase kaca, karung beras, lampu gantung, Pak Tono, Bu Sari, dan Kiko si kucing — masing-masing dengan label aksi pada kursor kustom (ikon mata/tangan/gelembung bicara).
- **4 karakter**: Raka (pemain, berjalan dengan animasi langkah ke titik yang diklik), Pak Tono (penjaga warung, ingat semua yang sudah kamu temukan — dialognya berubah di 8 keadaan cerita), Bu Sari (pelanggan terakhir, saksi kunci), Kiko (kucing, 3 keadaan: tidur, terjaga, makan).
- **46 baris dialog** bercabang dalam Bahasa Indonesia, diketik huruf demi huruf, termasuk respons beralasan untuk setiap percobaan yang salah.
- **4 benda inventaris**: Senter, Kerupuk, Kunci gembok, Tutup botol — dengan ikon yang digambar dan sistem pakai-benda-pada-tempat.
- **Rantai teka-teki 4 langkah** yang semuanya lahir dari cerita: dengar kesaksian Bu Sari → sorot etalase dengan senter (jejak kaki + tutup botol) → nyalakan radio (jingle kerupuk membangunkan Kiko) → tukar kerupuk dengan kunci di bawah karung beras → kunci pintunya.
- **6 tingkat petunjuk** pada tombol "? Petunjuk" yang selalu menunjuk langkah berikutnya, plus pelacak waktu & jumlah langkah di kartu kemenangan.
- **7 efek suara prosedural** WebAudio tanpa berkas audio: jangkrik malam, jingle radio, meong, bunyi kerupuk, kilau kunci, bunyi gembok, dan lonceng kemenangan.

## Cara bermain

Klik lantai untuk berjalan, klik tempat/orang untuk berinteraksi, klik benda di strip inventaris lalu klik tujuannya untuk memakai benda. Klik (atau spasi) untuk melanjutkan dialog. Selesaikan sebelum Bu Sari pulang: temukan kunci gemboknya.

## Menjalankan lokal

```sh
node serve.ts   # http://localhost:8080
```

Serahkan (hand-in) dengan `node main.ts` — menyalin `game/` dan `screenshots/` ke direktori keluaran dan menulis `dossier.json`.
