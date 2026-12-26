# Columbia

Situs profil dan layanan Columbia (Electrical Device Solutions & Partner), Lamongan. HTML, CSS, dan JavaScript biasa, tanpa proses build.

## Struktur

```
index.html            halaman utama
404.html              halaman untuk alamat yang salah
css/base.css          warna, tema, huruf, tombol
css/layout.css        header dan footer
css/sections.css      isi tiap bagian halaman
css/responsive.css    ukuran untuk tablet dan HP
css/motion.css        semua animasi
js/main.js            menjalankan semua modul
js/header.js          navbar tembus pandang di atas, solid saat digulir
js/theme.js           tombol terang/gelap
js/menu.js            menu tablet dan HP
js/survey-form.js     penyusun pesan WhatsApp
js/motion.js          memunculkan bagian saat digulir
img/                  foto
_headers              header HTTP di Cloudflare
banner-ai.html        banner lama, tidak dipakai halaman utama
```

## Menjalankan di komputer

```
python -m http.server 8123
```

Buka http://localhost:8123. Jangan buka `index.html` langsung dari folder, karena modul JavaScript butuh server.

## Setelah mengubah CSS atau JavaScript

Naikkan angka `?v=2` di `index.html` dan `404.html`, supaya browser pengunjung mengambil file terbaru.

## Mengubah nomor WhatsApp

Ganti `6282229501992` di `index.html` dan `js/survey-form.js`.

## Kontak

WhatsApp: +62 822-2950-1992
