# **STATISTIKA REGRESI**

# A. Pengertian dan Data Bivariat

Statistika regresi mempelajari hubungan antarvariabel dan membentuk model untuk memperkirakan nilai suatu variabel berdasarkan variabel lain. Regresi linear sederhana menggunakan satu variabel bebas dan satu variabel terikat dengan model garis lurus.  
Data bivariat adalah data yang memuat dua variabel berpasangan. Misalnya, lama belajar (X, jam) dan nilai ujian (Y, poin) dari siswa yang sama.  
X: variabel independen/bebas (prediktor), digunakan untuk memperkirakan Y.  
Y: variabel dependen/terikat (respons), nilai yang ingin diperkirakan.  
n: jumlah pasangan data. Setiap pasangan (x,y) harus berasal dari objek atau periode yang sama.

# B. Diagram Pencar (Scatter Plot)

Diagram pencar menampilkan pasangan data (x,y) sebagai titik pada bidang Kartesius. Letakkan X pada sumbu horizontal dan Y pada sumbu vertikal. Perhatikan arah, bentuk, dan kerapatan pola titik.  
Korelasi positif: ketika X meningkat, Y cenderung meningkat (pola naik).  
Korelasi negatif: ketika X meningkat, Y cenderung menurun (pola turun).  
Tidak ada korelasi linear: titik tidak menunjukkan kecenderungan garis lurus yang jelas.  
Bentuk tren dapat linear (mendekati garis lurus) atau non-linear (misalnya kurva). Titik yang jauh dari pola umum disebut pencilan (outlier).  
Korelasi bukan sebab-akibat. Hubungan dua variabel dapat dipengaruhi variabel lain; r mendekati nol juga tidak menyingkirkan hubungan non-linear.

# C. Regresi Linear Sederhana

## 1\. Persamaan garis regresi

Garis best-fit mewakili kecenderungan data, tidak harus melalui setiap titik, tetapi pada regresi kuadrat terkecil dengan intersep selalu melalui (x̄, ȳ).  
**Rumus: ŷ \= a \+ bx**  
ŷ \= nilai prediksi Y; x \= nilai X; a \= intersep (prediksi ketika x \= 0); b \= gradien (perubahan prediksi Y tiap kenaikan satu satuan X).  
Jika b \> 0, tren naik; jika b \< 0, tren turun; jika b \= 0, garis mendatar. Intersep hanya perlu ditafsirkan secara nyata jika x \= 0 masuk akal dalam konteks.

## 2\. Metode kuadrat terkecil (least squares)

Residu (ε) adalah selisih nilai aktual dan prediksi: ε \= y − ŷ. Residu positif berarti titik berada di atas garis; negatif berarti di bawah garis.  
Metode kuadrat terkecil memilih garis yang meminimalkan jumlah kuadrat residu: SSE \= Σ(y − ŷ)². Kuadrat mencegah residu positif dan negatif saling meniadakan.

## 3\. Menghitung persamaan regresi

Rata-rata: x̄ \= Σx/n; ȳ \= Σy/n.  
SSxy \= Σ\[(x − x̄)(y − ȳ)\] \= Σxy − (Σx × Σy)/n.  
SSxx \= Σ(x − x̄)² \= Σx² − (Σx)²/n.  
SSyy \= Σ(y − ȳ)² \= Σy² − (Σy)²/n.  
**Gradien: b \= SSxy / SSxx.**  
**Intersep: a \= ȳ − bx̄.**  
Rumus langsung alternatif: b \= \[nΣxy − (Σx)(Σy)\] / \[nΣx² − (Σx)²\]; a \= (Σy − bΣx)/n.  
Langkah: buat kolom x, y, x², y², xy; jumlahkan; hitung SSxy dan SSxx; tentukan b lalu a; substitusikan ke ŷ \= a \+ bx. X harus memiliki variasi (SSxx \> 0).

## 4\. Interpolasi dan ekstrapolasi

Interpolasi memperkirakan Y untuk X di dalam rentang data pengamatan. Ekstrapolasi memperkirakan Y untuk X di luar rentang tersebut. Ekstrapolasi lebih berisiko karena tren belum tentu berlanjut.

# D. Analisis Korelasi

Koefisien korelasi Pearson (Product Moment), r, mengukur arah dan kekuatan hubungan linear dua variabel kuantitatif.  
**Rumus: r \= SSxy / √(SSxx × SSyy).**  
Rumus langsung: r \= \[nΣxy − (Σx)(Σy)\] / √(\[nΣx² − (Σx)²\]\[nΣy² − (Σy)²\]).  
−1 ≤ r ≤ 1, dengan r \= \+1 hubungan linear positif sempurna, r \= −1 negatif sempurna, dan r \= 0 tidak ada hubungan linear. Jika X atau Y konstan, r tidak terdefinisi.  
Pedoman kekuatan korelasi sesuai PDF latihan (berdasarkan \|r\|):  
0,00–0,19: sangat lemah; 0,20–0,39: lemah; 0,40–0,59: sedang; 0,60–0,79: kuat; 0,80–1,00: sangat kuat.  
Gunakan batas interval 0,2; 0,4; 0,6; 0,8 tanpa membulatkan r terlebih dahulu. Kategori ini merupakan pedoman, bukan batas universal.  
Contoh: r \= −0,71 menunjukkan hubungan linear negatif yang kuat; r \= 0,82 menunjukkan hubungan positif yang sangat kuat.

# E. Koefisien Determinasi

Koefisien determinasi (R²) menunjukkan proporsi variasi Y dalam data yang dapat dijelaskan oleh model regresi.  
Untuk regresi linear sederhana dengan intersep: R² \= r² \= (SSxy)²/(SSxx × SSyy).  
Bentuk umum pada model dengan intersep: R² \= 1 − SSE/SSyy.  
Koefisien determinasi dalam persen: KD \= R² × 100%.  
Contoh: r \= 0,82 → R² \= 0,6724 → KD \= 67,24%. Artinya 67,24% variasi Y pada data dijelaskan oleh model linear dengan X; 32,76% tidak dijelaskan oleh model. Ini bukan persentase sebab-akibat atau jaminan ketepatan prediksi baru.

# F. Contoh Soal dan Pembahasan Manual

Contoh ilustratif (bukan data BPS): lama belajar X (jam) dan nilai ujian Y (poin).  
Pasangan data: (1,50), (2,55), (3,65), (4,60), (5,70).  
Tentukan persamaan regresi, prediksi ketika X \= 3,5 dan X \= 6, nilai korelasi, serta koefisien determinasi.

## 1\. Hitung jumlah data

x: 1, 2, 3, 4, 5 → Σx \= 15  
y: 50, 55, 65, 60, 70 → Σy \= 300  
x²: 1, 4, 9, 16, 25 → Σx² \= 55  
y²: 2500, 3025, 4225, 3600, 4900 → Σy² \= 18250  
xy: 50, 110, 195, 240, 350 → Σxy \= 945  
n \= 5; x̄ \= 3; ȳ \= 60\.  
SSxx \= 55 − 225/5 \= 10; SSyy \= 18250 − 90000/5 \= 250; SSxy \= 945 − 4500/5 \= 45\.

## 2\. Tentukan garis regresi

b \= 45/10 \= 4,5; a \= 60 − 4,5(3) \= 46,5.  
**Jawaban: ŷ \= 46,5 \+ 4,5x. Setiap tambahan satu jam belajar berkaitan dengan kenaikan prediksi nilai sebesar 4,5 poin.**

## 3\. Prediksi dan residu

Interpolasi x \= 3,5: ŷ \= 46,5 \+ 4,5(3,5) \= 62,25.  
Ekstrapolasi x \= 6: ŷ \= 46,5 \+ 4,5(6) \= 73,5; interpretasikan dengan hati-hati.  
Untuk x \= 3, y aktual \= 65 dan ŷ \= 60, sehingga ε \= 65 − 60 \= 5\.

## 4\. Korelasi dan determinasi

r \= 45/√(10 × 250\) \= 45/50 \= 0,90 (positif, sangat kuat).  
R² \= 0,90² \= 0,81; KD \= 81%.  
Kesimpulan: model menjelaskan 81% variasi nilai ujian pada data ilustratif, sedangkan 19% tidak dijelaskan oleh model.

# G. Praktik Regresi Linear dengan Microsoft Excel

Diadaptasi dari PDF Latihan Regresi Linear, Analisis Korelasi & Determinasi Kelas XII.

## 1\. Tentukan topik dan ambil data BPS

Contoh pertanyaan: apakah jumlah penduduk (X) memiliki hubungan dengan jumlah sekolah (Y) di kabupaten/kota Jawa Timur? Ambil minimal 10 pasangan data dari https\://www\.bps.go.id/ dengan wilayah, periode, dan satuan yang konsisten. Catat nama tabel, tahun, wilayah, satuan, dan tautan sumber.

## 2\. Buat tabel dan diagram pencar

Susun kolom A \= kabupaten/kota, B \= X, C \= Y aktual; baris 2–11 untuk 10 pasangan. Blok B2:C11, pilih Insert → Scatter → Scatter with only Markers. Klik titik grafik, Add Trendline → Linear, lalu aktifkan Display Equation on chart dan Display R-squared value on chart.

## 3\. Hitung parameter dan ukuran hubungan

F2 (a/intersep): \=INTERCEPT(C2:C11,B2:B11)  
F3 (b/gradien): \=SLOPE(C2:C11,B2:B11)  
F4 (r): \=CORREL(B2:B11,C2:C11)  
F5 (R²): \=RSQ(C2:C11,B2:B11)  
Untuk KD, format F5 sebagai persen, atau kalikan R² dengan 100 untuk nilai numerik persen. Sesuaikan pemisah argumen koma atau titik koma dengan pengaturan Excel.

## 4\. Prediksi dan interpretasi

D2 (Y prediksi): \=\$F\$2+\$F\$3\*B2; salin ke bawah. E2 (residu): \=C2-D2; salin ke bawah. Gunakan koefisien asli dari sel, bukan angka trendline yang telah dibulatkan.  
Tulis persamaan regresi, arti gradien, arah dan kekuatan r, persentase variasi Y yang dijelaskan model, dan kesimpulan tanpa klaim kausal.

## 5\. Format laporan sesuai tugas guru

Laporan PDF 2–4 halaman: identitas, rumusan masalah, sumber BPS, tabel data; hasil Excel (scatter plot, trendline, persamaan, R², r); interpretasi dan kesimpulan. Nama file: Kelas\_Nama\_RegresiLinear.pdf.

# H. Latihan Mandiri Tambahan

1\. Jika ŷ \= 125 \+ 0,003x, tentukan prediksi saat x \= 10.000 dan jelaskan arti gradien.  
2\. Jika r \= −0,71, tentukan arah, kekuatan korelasi dan KD.  
3\. Jika data X berada pada rentang 10–50, klasifikasikan prediksi pada x \= 25 dan x \= 70\.  
Kunci: (1) 155; kenaikan satu satuan X berkaitan dengan kenaikan prediksi Y sebesar 0,003. (2) Negatif kuat; KD \= 50,41%. (3) Interpolasi dan ekstrapolasi.

# Referensi

Dicky Susanto, dkk. (2021). Matematika untuk SMA/SMK Kelas XI, Bab 3 Statistika, hlm. 79–130. Kemendikbudristek. (PDF dari guru).  
Latihan Regresi Linear, Analisis Korelasi & Determinasi, Kelas XII — Eksplorasi Data BPS dengan Microsoft Excel, hlm. 1–8. (PDF dari guru).  
[Penn State University — STAT 200, Lesson 12: Correlation & Simple Linear Regression.](https://online.stat.psu.edu/stat200/Lesson12)  
[Microsoft Support — Statistical functions (reference).](https://support.microsoft.com/en-us/excel/statistical-functions-reference)