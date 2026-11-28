# **TRANSFORMASI FUNGSI**

# A. Pengertian Transformasi Fungsi

Transformasi fungsi adalah perubahan posisi, orientasi, atau skala grafik suatu fungsi asal berdasarkan aturan tertentu. Dari persamaan awal y \= f(x), dapat diperoleh persamaan bayangan dengan mengubah input, output, atau koordinat titik-titik grafik. Translasi menggeser grafik, refleksi mencerminkan grafik, dilatasi mengubah skalanya, dan rotasi memutar grafik terhadap pusat tertentu.  
[Referensi: OpenStax, College Algebra 2e, bagian 3.5 (Transformation of Functions).](https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions)

# B. Jenis-Jenis Transformasi Fungsi

## 1\. Translasi (Pergeseran)

Translasi memindahkan grafik tanpa mengubah bentuk dan ukurannya.  
Vertikal: y \= f(x) \+ b. Jika b positif, grafik bergeser ke atas; jika negatif, ke bawah.  
Horizontal: y \= f(x − a). Jika a positif, grafik bergeser ke kanan; jika negatif, ke kiri.  
Gabungan: y \= f(x − a) \+ b.

## 2\. Refleksi (Pencerminan)

Refleksi menghasilkan bayangan grafik terhadap sumbu atau garis cermin tertentu.  
Terhadap sumbu-X: y \= −f(x).  
Terhadap sumbu-Y: y \= f(−x).  
Terhadap garis y \= x: x \= f(y).  
Terhadap garis y \= −x: x \= −f(−y).  
Terhadap garis x \= h: y \= f(2h − x).  
Terhadap garis y \= k: y \= 2k − f(x).  
Catatan: hasil pencerminan terhadap garis y \= x atau y \= −x tidak selalu merupakan fungsi y terhadap x.

## 3\. Dilatasi (Perubahan Skala)

Dilatasi mengubah skala grafik. Untuk faktor positif k:  
Vertikal (sejajar sumbu-Y): y \= k·f(x). Jika k \> 1 grafik meregang; jika 0 \< k \< 1 grafik menyusut.  
Horizontal (sejajar sumbu-X): y \= f(kx). Jika k \> 1 grafik menyusut dengan faktor 1/k; jika 0 \< k \< 1 grafik meregang dengan faktor 1/k.  
Jika yang dimaksud faktor skala horizontal geometris k, rumusnya y \= f(x/k). Pada latihan nomor 6 digunakan konvensi y \= f(kx) sesuai catatan.

## 4\. Rotasi (Perputaran)

Rotasi memutar grafik terhadap pusat tertentu tanpa mengubah ukuran. Berikut rumus langsung tanpa matriks untuk pusat O(0,0). Sudut positif berlawanan arah jarum jam dan sudut negatif searah jarum jam.  
Rumus umum koordinat: x′ \= x cos α − y sin α; y′ \= x sin α \+ y cos α.  
90° berlawanan arah jarum jam (atau 270° searah): (x,y) → (−y,x). Persamaan bayangan: −x \= f(y).  
180° (kedua arah): (x,y) → (−x,−y). Persamaan bayangan: y \= −f(−x).  
270° berlawanan arah jarum jam (atau 90° searah): (x,y) → (y,−x). Persamaan bayangan: x \= f(−y).  
360° (kedua arah): (x,y) → (x,y). Persamaan bayangan: y \= f(x).  
Untuk sudut umum, persamaan bayangan langsung: −x sin α \+ y cos α \= f(x cos α \+ y sin α).  
Catatan: pada persamaan bayangan, x dan y adalah koordinat baru. Rotasi tidak selalu menghasilkan fungsi y terhadap x.  
[Referensi aturan rotasi: Alloprof, Rotation on a Cartesian Plane.](https://www.alloprof.qc.ca/en/students/vl/mathematics/rotation-on-a-cartesian-plane-m1322)

# C. Latihan Soal dan Pembahasan

## 1\. Translasi vertikal

Soal: Fungsi awal y \= 2x \+ 8 digeser ke atas 8 satuan. Tentukan persamaan baru.  
Pembahasan: g(x) \= f(x) \+ 8 \= 2x \+ 8 \+ 8\.  
**Jawaban: y \= 2x \+ 16\.**

## 2\. Translasi horizontal

Soal: f(x) \= x² − 4x \+ 3 digeser ke kanan 3 satuan. Tentukan persamaan bayangan.  
Pembahasan: g(x) \= f(x − 3\) \= (x − 3)² − 4(x − 3\) \+ 3\.  
\= x² − 6x \+ 9 − 4x \+ 12 \+ 3\.  
**Jawaban: y \= x² − 10x \+ 24\.**

## 3\. Refleksi terhadap sumbu-X

Soal: y \= 2x² \+ 5x − 3 direfleksikan terhadap sumbu-X. Tentukan persamaan bayangan.  
Pembahasan: g(x) \= −f(x) \= −(2x² \+ 5x − 3).  
**Jawaban: y \= −2x² − 5x \+ 3\.**

## 4\. Refleksi terhadap sumbu-Y

Soal: f(x) \= 2ˣ direfleksikan terhadap sumbu-Y. Tentukan bentuk fungsi baru dan makna matematisnya.  
Pembahasan: g(x) \= f(−x) \= 2⁻ˣ \= (1/2)ˣ.  
**Jawaban: y \= (1/2)ˣ. Grafik berubah dari pertumbuhan menjadi peluruhan eksponensial.**

## 5\. Dilatasi vertikal

Soal: Grafik y \= x² − 2 didilatasi vertikal dengan k \= 3\. Tentukan persamaan baru.  
Pembahasan: g(x) \= k·f(x) \= 3(x² − 2).  
**Jawaban: y \= 3x² − 6\.**

## 6\. Dilatasi horizontal

Soal: f(x) \= 4x \+ 1 mengalami dilatasi horizontal dengan k \= 2 menggunakan aturan f(kx). Tentukan hasil transformasi.  
Pembahasan: g(x) \= f(2x) \= 4(2x) \+ 1\.  
**Jawaban: y \= 8x \+ 1\. Grafik menyusut secara horizontal dengan faktor 1/2.**

## 7\. Rotasi 90° berlawanan arah jarum jam

Soal: Garis y \= 3x − 2 diputar 90° berlawanan arah jarum jam terhadap pusat O(0,0). Tentukan persamaan garis bayangan.  
Pembahasan: (x′,y′) \= (−y,x), sehingga x \= y′ dan y \= −x′.  
Substitusi ke persamaan asal: −x′ \= 3y′ − 2\.  
3y′ \= 2 − x′.  
**Jawaban: y \= (2 − x)/3 \= −(1/3)x \+ 2/3, atau x \+ 3y − 2 \= 0\.**