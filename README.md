# Aplikasi Colly — Prototype Demo

Prototype edukasi antarmuka berdasarkan `wireframe.json` v1.1.0.

## Teknologi
- HTML, CSS, JavaScript ES Modules.
- Hash-based routing untuk GitHub Pages.
- Komponen dan halaman modular.
- Konfigurasi layar, route, dan konten berasal dari `wireframe.json`.

## Menjalankan lokal
```bash
python -m http.server 8000
```
Buka `http://localhost:8000`.

## Pengujian
Tidak memerlukan dependency tambahan. Dengan Node.js 18+:
```bash
npm test
```
Pengujian memeriksa konsistensi requirement, pemetaan route, kontrak komponen, dan batasan mode demo.

## Source of truth
`wireframe.json` v1.1.0 adalah source of truth. UI membaca konfigurasi wireframe saat runtime; perubahan requirement harus melalui pembaruan spesifikasi yang disetujui.

## Batasan
Tidak ada autentikasi, pengumpulan data pribadi/keuangan, pengajuan pencairan, pembayaran, integrasi WhatsApp, input pengguna, atau pengiriman formulir. Seluruh transaksi, ulasan, status, dan nilai adalah data simulasi. Placeholder video tidak memutar media.
