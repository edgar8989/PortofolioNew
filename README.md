# Green Terminal Portfolio

Template portofolio Next.js dengan tema hitam-hijau, nuansa developer/terminal, dan 5 section full-screen.

## Kebutuhan
- Node.js 20.9 atau lebih baru
- npm

## Menjalankan project

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Untuk build production:

```bash
npm run build
npm start
```

## Mengganti konten

Semua teks utama, pengalaman, project, skill, dan tautan ada di:

`data/portfolio.ts`

Ubah:
- `profile.name`, `profile.role`, `profile.about`
- `profile.email`, `profile.github`, `profile.linkedin`
- `profile.skills`
- daftar `experiences`
- daftar `projects`

## Mengganti foto

Simpan foto kamu dengan nama `profile.jpg` di folder `public/`.

Struktur yang diharapkan:

```text
public/
└── profile.jpg
```

Kalau belum ada foto, area foto menampilkan placeholder.

## Struktur folder

```text
green-terminal-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── Portfolio.tsx
├── data/
│   └── portfolio.ts
├── public/
├── package.json
├── tsconfig.json
└── README.md
```

## Catatan layout

- 5 section: Home, About, Experience, Projects, Contact.
- Setiap section dirancang setinggi minimal satu viewport (`100svh`), dengan scroll-snap.
- Navigasi atas, indikator sisi kanan, dan tombol Explore dapat berpindah antar-section.
- Di tablet navigasi tetap horizontal dan kartu project menyesuaikan kolom.
- Di HP navigasi berubah menjadi menu hamburger dan konten menjadi satu kolom.
- Untuk section yang kontennya lebih panjang dari layar kecil, tinggi section dapat bertambah agar konten tidak terpotong.
