# SEO MathinSite

Alamat utama adalah [`https://mathinsite.naufalrafa.my.id/`](https://mathinsite.naufalrafa.my.id/). Beranda menargetkan pencarian merek **MathinSite** dan topik **matematika kelas 12 SMK semester ganjil**. Artikel menargetkan nama materinya setelah diterbitkan. Sitemap dan permintaan pengindeksan membantu penemuan halaman. Waktu pengindeksan dan peringkat ditentukan mesin pencari. [Panduan SEO Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## 1. Periksa hasil deploy

Gunakan `npm run build` sebagai Build Command dan `dist` sebagai Output Directory di Vercel. Sebelum memakai Search Console, pastikan produksi bisa diakses tanpa login. Jalankan perintah berikut setelah deploy.

```sh
site=https://mathinsite.naufalrafa.my.id
curl -sSI "$site/"
curl -sSI "$site/materi/statistika-regresi"
curl -sSI "$site/materi/tidak-ada"
curl -sSI "$site/halaman-tidak-ada"
curl -fsSi "$site/robots.txt"
curl -fsSi "$site/sitemap.xml"
curl -fsS "$site/" | grep -E '<title>|rel="canonical"|application/ld\+json' | cut -c1-240
curl -fsS "$site/materi/statistika-regresi" | grep -E 'rel="canonical"|name="robots"'
```

- Beranda dan artikel yang valid mengembalikan `200`. URL yang tidak ada mengembalikan `404`.
- `robots.txt` berisi teks biasa, mengizinkan perayapan, dan mencantumkan URL sitemap. `sitemap.xml` berisi XML. Pada peluncuran awal, sitemap hanya memuat beranda karena ketiga artikel masih draf.
- Canonical beranda mengarah ke domain utama. Canonical artikel mengarah ke URL artikel itu sendiri. Artikel draf mempunyai `noindex`, sedangkan beranda tidak.
- Periksa alias dengan `curl -sSI https://mathinsite.vercel.app/materi/statistika-regresi`. Jika alias memang akan selalu mengarah ke domain utama, buka **Project → Settings → Domains** di Vercel, edit redirect alias, dan pilih **308 Permanent Redirect**. Cek lagi bahwa tujuan redirect mempertahankan path artikel. [Pengaturan redirect Vercel](https://vercel.com/docs/redirects)

## 2. Verifikasi kepemilikan di Google Search Console

1. Buka [Google Search Console](https://search.google.com/search-console/) dan pilih **Add property → URL prefix**. Masukkan `https://mathinsite.naufalrafa.my.id/`.
2. Pilih **HTML file**, lalu unduh file yang diberikan Google. Letakkan file itu di `public/` dengan nama dan isi aslinya.
3. Deploy ulang. Buka URL file verifikasi yang ditunjukkan Google dan pastikan statusnya `200` serta isinya adalah token verifikasi.
4. Klik **Verify** di Search Console. Simpan file verifikasi di situs selama metode ini digunakan.

Jika memakai properti **Domain**, pilih domain yang DNS-nya bisa Anda kelola, tambahkan record TXT persis seperti yang diberikan Google, lalu jalankan verifikasi setelah record tersedia. Jika properti induk sudah terverifikasi, gunakan properti tersebut atau tambahkan properti URL-prefix untuk memantau MathinSite secara terpisah. [Panduan verifikasi Google](https://support.google.com/webmasters/answer/9008080)

## 3. Kirim sitemap dan periksa beranda

1. Buka **Indexing → Sitemaps**. Kirim `sitemap.xml` dan pantau apakah statusnya **Success**.
2. Masukkan URL beranda di **URL Inspection** dan klik **Test Live URL**. Periksa apakah Google bisa mengambil halaman dan apakah pengindeksan diizinkan. Jika beranda sudah pernah dirayapi, periksa juga canonical yang dipilih Google pada laporan versi terindeks.
3. Jika versi terbaru siap, klik **Request Indexing** untuk beranda. Cek kembali statusnya di **URL Inspection** setelah Google memprosesnya. [Panduan URL Inspection](https://support.google.com/webmasters/answer/12482179) · [Panduan laporan sitemap](https://support.google.com/webmasters/answer/10351509)

## 4. Terbitkan artikel dan pantau hasilnya

1. Isi `sections[].body` di file materi yang sesuai dalam [`src/content/materials/`](../src/content/materials/). Tinjau judul, deskripsi, dan isi, lalu ubah `status` dari `draft` ke `published`. Sesuaikan deskripsinya agar menggambarkan artikel yang sudah lengkap.
2. Build dan deploy. Pastikan respons HTML artikel bebas `noindex` dan canonical-nya sudah tercantum di sitemap. Periksa URL artikel di Search Console, lalu minta pengindeksan bila diperlukan.
3. Gunakan **Page indexing** untuk memeriksa beranda dan artikel yang terbit. Penyisihan artikel draf karena `noindex` sesuai dengan pengaturan situs.
4. Di **Performance → Search results**, pilih jenis pencarian **Web** dan lihat tab **Queries**. Mulai dari kueri `mathinsite`, `matematika kelas 12 smk`, `web mtk kelas 12 smk`, dan nama materi. Bandingkan impresi, klik, CTR, dan posisi rata-rata untuk rentang yang sebanding. Gunakan filter **Page** untuk membedakan hasil beranda dari artikel. [Pemantauan Search Console](https://support.google.com/webmasters/answer/6258314)

| Gejala | Pemeriksaan |
| --- | --- |
| Sitemap terbaca sebagai HTML | Periksa isi respons dengan `curl -fsSi`. Pastikan Vercel memakai output `dist/` dan aturan rute dari versi terbaru. |
| Laporan menunjukkan `soft 404` | Periksa status URL. Rute yang salah harus mengembalikan `404`. Untuk halaman valid yang ikut ditandai, periksa konten HTML dan sumber daya yang gagal dimuat lewat **Test Live URL**. |
| Google memilih canonical lain | Bandingkan canonical pada HTML awal, URL di sitemap, tautan internal, dan tujuan redirect alias. |
| Artikel terbit masih membawa `noindex` | Periksa `status` materi, versi deploy aktif, meta robots di HTML, dan header `X-Robots-Tag`. Jalankan **Test Live URL** setelah perbaikan. |

## 5. Bing Webmaster Tools

Setelah properti Google terverifikasi, buka [Bing Webmaster Tools](https://www.bing.com/webmasters/). Pilih **Import from Google Search Console**, pilih properti MathinSite, lalu periksa apakah sitemap ikut terimpor. Gunakan laporan URL Bing untuk memeriksa beranda dan artikel yang sudah terbit. [Panduan verifikasi dan impor Bing](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b)
