# Aplikasi Colly — Prototype Demo

Prototype edukasi antarmuka berdasarkan `wireframe.json` v1.1.0.

- Static site: HTML, CSS, JavaScript ES modules.
- Deployment: GitHub Pages melalui GitHub Actions.
- Data: mock data lokal dan fiktif, berlabel DEMO/CONTOH.
- Routing: hash-based internal routes agar mendukung GitHub Pages tanpa server rewrite.

## Menjalankan lokal

```bash
python -m http.server 8000
```

Buka `http://localhost:8000`.

## Validasi requirement

Dengan Node.js:

```bash
node tests/requirement-checks.js
```

## Batasan

Tidak ada autentikasi, pengumpulan data pribadi/keuangan, pengajuan pencairan, pembayaran, integrasi WhatsApp, atau pengiriman formulir. Tidak ada klaim program hadiah atau transaksi nyata.

`wireframe.json` v1.1.0 adalah source of truth. Perubahan scope harus melalui pembaruan requirement terlebih dahulu.
