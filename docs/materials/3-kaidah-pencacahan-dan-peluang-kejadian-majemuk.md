# **KAIDAH PENCACAHAN DAN PELUANG KEJADIAN MAJEMUK**

**KAIDAH PENCACAHAN**

1. Aturan Penjumlahan dan Perkalian  
* atau → (+) penjumlahan → contoh: pilihan mobil  
* dan → (x) perkalian → contoh: cara memakai baju & celana  
2. Filling Slots  
   Mengisi slot sesuai aturan  
     
   Contoh:  
   P, I, N, T, A, R  
     
- Vokal di awal

| 2 | 5 | 4 | 3 | 2 | 1 | \= 240 |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| A, I |  |  |  |  |  |  |


- Konsonan di awal

| 4 | 5 | 4 | 3 | 2 | 1 | \= 480 |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| P, N, T, R |  |  |  |  |  |  |


**Bilangan (Filling Slots)**

Dari angka 1, 2, 3, 4, 5, dan 6 (n \= 6), akan dibentuk bilangan 3 digit.

**a. Angka boleh berulang**

6 × 6 × 6 \= 216

**b. Angka tidak boleh berulang**

6 × 5 × 4 \= 120

**c. Bilangan ganjil, angka tidak berulang**

Satuan harus 1, 3, atau 5\. Isi satuan terlebih dahulu.

5 × 4 × 3 \= 60

**d. Bilangan \> 300, angka berbeda**

Ratusan dapat diisi 3, 4, 5, atau 6\.

4 × 5 × 4 \= 80

**e. Bilangan \< 600, angka berbeda**

Ratusan dapat diisi 1, 2, 3, 4, atau 5\.

5 × 5 × 4 \= 100

**f. Bilangan genap \< 500, angka berbeda**

Satuan 2: 3 × 4 × 1 \= 12

Satuan 4: 3 × 4 × 1 \= 12

Satuan 6: 4 × 4 × 1 \= 16

Total \= 12 \+ 12 \+ 16 \= 40

**PERMUTASI**

Permutasi memperhatikan urutan objek.

**1\. Permutasi n objek berbeda**

Rumus: P \= n\!

Contoh: Berapa banyak susunan berbeda jika 5 anak berjejer untuk berfoto?

P \= 5\! \= 5 × 4 × 3 × 2 × 1 \= 120

**2\. Permutasi r dari n objek berbeda**

Rumus: P(n,r) \= n\! / (n − r)\!

Contoh: Dari 7 orang, dipilih 3 orang sebagai ketua, sekretaris, dan bendahara. Berapa banyak susunannya?

n \= 7, r \= 3

P(7,3) \= 7\! / (7 − 3)\! \= 7\! / 4\! \= 7 × 6 × 5 \= 210

**3\. Permutasi pada objek yang sama**

Rumus: P \= n\! / (r₁\! × r₂\! × r₃\! × …)

Contoh: Berapa banyak susunan berbeda dari huruf pada kata MATAMU?

n \= 6, M \= 2, A \= 2

P \= 6\! / (2\! × 2\!) \= 720 / 4 \= 180

**4\. Permutasi siklik (melingkar)**

Rumus: P \= (n − 1)\!

Contoh: Berapa banyak susunan berbeda jika 5 anak duduk mengelilingi api unggun?

P \= (5 − 1)\! \= 4\! \= 4 × 3 × 2 × 1 \= 24

**KOMBINASI**

Kombinasi merupakan proses pemilihan beberapa objek dari sekumpulan objek tanpa memperhatikan urutannya.

**Perbedaan permutasi dan kombinasi**

Permutasi: urutan diperhatikan (AB ≠ BA). Contoh: memilih ketua dan sekretaris.

Kombinasi: urutan diabaikan (AB \= BA). Contoh: memilih anggota kelompok.

**1\. Kombinasi standar (tanpa pengulangan)**

Memilih r objek dari n objek berbeda yang tersedia, dengan setiap objek hanya boleh dipilih satu kali.

Rumus: C(n,r) \= n\! / \[r\! × (n − r)\!\]

Sifat-sifat khusus:

Jika r \> n, maka C(n,r) \= 0

C(n,0) \= 1

C(n,1) \= n

C(n,n) \= 1

**2\. Kombinasi berulang**

Memilih r objek dari n jenis objek berbeda, dengan objek dari jenis yang sama boleh dipilih lebih dari satu kali.

Rumus: C(n \+ r − 1,r) \= (n \+ r − 1)\! / \[r\! × (n − 1)\!\]

**3\. Aplikasi khusus: solusi persamaan linear bilangan bulat non-negatif**

Untuk mencari banyaknya solusi bilangan bulat non-negatif dari persamaan:

x₁ \+ x₂ \+ x₃ \+ … \+ xᵣ \= n

Rumus: C(n \+ r − 1,n)

**PELUANG SUATU KEJADIAN**

**Istilah dan rumus dasar**

Ruang sampel (S): himpunan semua hasil yang mungkin terjadi dalam suatu percobaan.

Rumus peluang kejadian A (jika semua titik sampel sama mungkin):

P(A) \= n(A) / n(S)

n(A) \= banyak anggota kejadian A

n(S) \= jumlah seluruh titik sampel

**PELUANG KEJADIAN MAJEMUK**

**1\. Kejadian saling lepas (ATAU / ∪)**

Kejadian A dan B tidak memiliki irisan, sehingga n(A ∩ B) \= 0\.

Rumus: P(A ∪ B) \= P(A) \+ P(B)

Contoh: Sebuah dadu bersisi 6 dilempar satu kali. S \= {1, 2, 3, 4, 5, 6}, n(S) \= 6\. Berapa peluang muncul angka 2 atau angka ganjil?

A \= {2}, B \= {1, 3, 5}

P(A ∪ B) \= 1/6 \+ 3/6 \= 4/6 \= 2/3

**2\. Kejadian tidak saling lepas (ATAU / ∪)**

Kejadian A dan B memiliki irisan, sehingga n(A ∩ B) ≠ 0\.

Rumus: P(A ∪ B) \= P(A) \+ P(B) − P(A ∩ B)

Contoh: Sebuah dadu dilempar satu kali. Berapa peluang muncul angka genap atau angka prima?

A \= {2, 4, 6}, B \= {2, 3, 5}, A ∩ B \= {2}

P(A ∪ B) \= 3/6 \+ 3/6 − 1/6 \= 5/6

**3\. Kejadian saling bebas (DAN / ∩)**

Terjadi ketika suatu kejadian tidak memengaruhi peluang kejadian lainnya. Contoh: melempar koin dan dadu secara bersamaan.

Rumus: P(A ∩ B) \= P(A) × P(B)

Contoh: Peluang Andi lulus adalah 0,8 dan peluang Budi lulus adalah 0,7. Jika keduanya saling bebas, berapa peluang Andi lulus dan Budi tidak lulus?

P(Budi tidak lulus) \= 1 − 0,7 \= 0,3

P(Andi lulus ∩ Budi tidak lulus) \= 0,8 × 0,3 \= 0,24

**4\. Peluang kejadian bersyarat**

Peluang terjadinya suatu kejadian dengan syarat kejadian lain sudah terjadi. Contohnya adalah pengambilan objek berurutan tanpa pengembalian, ketika kejadian pertama memengaruhi peluang kejadian berikutnya.

**a. Peluang irisan (pengambilan berurutan tanpa pengembalian)**

P(A ∩ B) \= P(A) × P(B\|A)

**b. Peluang suatu kejadian dengan syarat kejadian lain telah terjadi**

P(B\|A) \= P(A ∩ B) / P(A), dengan P(A) \> 0

P(B\|A) menyatakan peluang kejadian B dengan syarat kejadian A sudah terjadi.