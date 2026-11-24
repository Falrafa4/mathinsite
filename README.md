# MathinSite

MathinSite adalah situs pembelajaran matematika untuk siswa kelas XII SMK semester ganjil. Proyek ini dibuat untuk memenuhi penugasan mata pelajaran matematika sebagai pengganti Kegiatan Pengganti Pembelajaran (KPP) di SMK Telkom Sidoarjo. Tujuannya adalah menyediakan materi dan latihan soal yang bisa diakses siswa secara daring dan gratis.

## Materi pembelajaran

Pilih materi melalui Roadmap di beranda atau dropdown **Materi** di navbar. Setiap halaman materi memiliki daftar isi yang bisa diklik untuk menuju submateri. Ketiga halaman beserta kerangka submaterinya sudah tersedia. Penjelasan lengkap dan latihan soal masih disiapkan.

| Materi | Cakupan | Rute |
| --- | --- | --- |
| Statistika Regresi | Konsep dasar regresi, rumus perhitungan, dan penerapan pada *machine learning* | `/materi/statistika-regresi` |
| Transformasi Fungsi | Translasi, refleksi, rotasi, dilatasi, dan penerapan dalam kehidupan sehari-hari | `/materi/transformasi-fungsi` |
| Kaidah Pencacahan dan Peluang Kejadian Majemuk | Konsep dan rumus kaidah pencacahan dan perkalian, peluang dasar, serta peluang kejadian majemuk | `/materi/kaidah-pencacahan-dan-peluang-kejadian-majemuk` |

## Menjalankan proyek secara lokal

Gunakan Node.js 24 dan npm. Dari direktori proyek, jalankan perintah berikut.

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite di terminal. Alamat default-nya adalah `http://localhost:5173`.

| Perintah | Kegunaan |
| --- | --- |
| `npm run lint` | Memeriksa kode dengan ESLint. |
| `npm run build` | Memeriksa tipe TypeScript dan menghasilkan build produksi di `dist/`. |
| `npm run preview` | Meninjau hasil build secara lokal. Jalankan setelah `npm run build`. |

MathinSite menggunakan React dan TypeScript, dengan Vite untuk pengembangan dan build, React Router untuk navigasi, Tailwind CSS untuk tampilan, dan Motion untuk animasi. Animasi mengikuti preferensi **Reduce Motion** perangkat. Build membuat HTML per rute, sitemap, dan `robots.txt` di `dist/`. [`vercel.json`](vercel.json) melayani HTML yang sesuai untuk setiap rute dan mengembalikan status 404 untuk alamat yang tidak dikenal.

Lihat [panduan SEO dan Google Search Console](docs/seo.md) untuk memeriksa hasil deploy, mengirim sitemap, dan memantau kueri pencarian.

## Menambahkan isi materi

1. Buka file topik yang sesuai di [`src/content/materials/`](src/content/materials/).
2. Cari submateri di dalam array `sections` lalu isi properti `body` dengan konten JSX. Pertahankan `id` agar tautan langsung dari daftar isi tetap berfungsi.
3. Buka halaman materi di browser dan periksa tampilannya. Judul serta urutan submateri pada Roadmap mengikuti array yang sama.

Contoh pengisian untuk submateri Statistika Regresi.

```tsx
{
  id: "konsep-dasar-statistika-regresi",
  title: "Konsep dasar statistika regresi",
  body: <p>Tambahkan penjelasan konsep dasar regresi di sini.</p>,
}
```

### Lokasi kode utama

- [`src/App.tsx`](src/App.tsx) mendefinisikan rute beranda, halaman materi, dan halaman 404.
- [`src/pages/MaterialPage.tsx`](src/pages/MaterialPage.tsx) menampilkan sampul, daftar isi, dan isi setiap submateri.
- [`src/components/layout/`](src/components/layout/) berisi tata letak, navbar, dan footer yang dipakai bersama.
