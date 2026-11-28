import { InlineMath } from "react-katex";
import image from "../../assets/images/peluang.jpg";
import dice from "../../assets/images/materials/double-six-dice.jpg";
import { Formula, LessonFigure, LessonSource, WorkedExample } from "../../components/materials/LessonElements";
import ProbabilityDemo from "../../components/materials/ProbabilityDemo";
import { defaultPublication, type Material } from "./types";

export const pencacahanDanPeluang: Material = {
  slug: "kaidah-pencacahan-dan-peluang-kejadian-majemuk",
  title: "Kaidah Pencacahan & Peluang Kejadian Majemuk",
  status: "published",
  description: "Pelajari aturan pencacahan, permutasi, kombinasi, serta peluang gabungan, irisan, dan bersyarat melalui contoh lengkap dan kisi dua dadu interaktif.",
  hook: "Kalau dua dadu dilempar, apakah lebih mudah mendapat jumlah minimal 9 atau mendapat angka genap pada dadu pertama? Hitung kemungkinan yang memenuhi aturan untuk membandingkannya.",
  image: { src: image, width: 6303, height: 4109 },
  publication: defaultPublication,
  sections: [
    {
      id: "konsep-kaidah-pencacahan-dan-perkalian",
      title: "Konsep kaidah pencacahan dan perkalian",
      body: (
        <>
          <p>Kaidah pencacahan menentukan banyak hasil tanpa menuliskan semuanya. Ini membantu menentukan kemungkinan kombinasi pilihan, susunan, atau kejadian sebelum menghitung peluangnya.</p>
          <ul className="list-disc space-y-2 pl-6 text-sm">
            <li><strong>Aturan penjumlahan.</strong> Jumlahkan banyak pilihan dari kasus yang saling lepas. Jika kamu memilih satu mobil dari 3 mobil manual atau 2 mobil otomatis pada dua kelompok terpisah, ada 3 + 2 = 5 pilihan.</li>
            <li><strong>Aturan perkalian.</strong> Kalikan banyak pilihan pada tahapan yang harus dilakukan bersama. Jika tiap baju dari 3 pilihan bisa dipasangkan dengan tiap celana dari 2 pilihan, ada 3 × 2 = 6 pasangan. Jika banyak pilihan tahap berikutnya bergantung pada kasus sebelumnya, hitung tiap kasus dahulu lalu jumlahkan.</li>
          </ul>
          <p><LessonSource href="https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-5-counting-principles">OpenStax tentang aturan pencacahan</LessonSource></p>
          <WorkedExample title="Isi slot huruf PINTAR" question="Berapa susunan keenam huruf yang diawali vokal? Berapa yang diawali konsonan? Setiap huruf dipakai sekali.">
            <p>Isi posisi dengan syarat paling ketat terlebih dahulu. Huruf pertama punya 2 pilihan vokal, yaitu A dan I, atau 4 pilihan konsonan, yaitu P, N, T, dan R. Setelah posisi pertama ditentukan, sisa posisi punya 5, 4, 3, 2, dan 1 pilihan.</p>
            <Formula
              math={String.raw`\begin{aligned}
                \text{Vokal awal: }&2\cdot5\cdot4\cdot3\cdot2\cdot1=240\\
                \text{Konsonan awal: }&4\cdot5\cdot4\cdot3\cdot2\cdot1=480
              \end{aligned}`}
              explanation="Faktor pertama adalah pilihan untuk huruf awal, yaitu 2 vokal atau 4 konsonan. Faktor 5, 4, 3, 2, dan 1 adalah banyak pilihan di posisi berikutnya tanpa pengulangan."
            />
            <p>Keduanya saling lepas dan mencakup semua susunan. Totalnya 240 + 480 = 720.</p>
          </WorkedExample>
          <WorkedExample title="Menyusun bilangan tiga digit" question="Gunakan digit 1 sampai 6 untuk membentuk bilangan tiga digit dengan syarat berikut.">
            <ul className="list-disc space-y-2 pl-6 text-sm">
              <li><strong>Boleh berulang.</strong> Tiap slot punya 6 pilihan sehingga hitungannya 6 × 6 × 6 = 216.</li>
              <li><strong>Digit berbeda.</strong> Tiap digit terpakai mengurangi pilihan satu. Hasilnya 6 × 5 × 4 = 120.</li>
              <li><strong>Ganjil dan digit berbeda.</strong> Pilih satuan dari 1, 3, 5. Sisa lima digit bisa mengisi ratusan dan sisa empat mengisi puluhan. Hasilnya 3 × 5 × 4 = 60.</li>
              <li><strong>Lebih dari 300 dan digit berbeda.</strong> Ratusan bisa diisi 3, 4, 5, atau 6. Karena digit 0 tidak tersedia, semuanya melewati 300. Hasilnya 4 × 5 × 4 = 80.</li>
              <li><strong>Kurang dari 600 dan digit berbeda.</strong> Ratusan hanya 1 sampai 5. Hasilnya 5 × 5 × 4 = 100.</li>
              <li><strong>Genap, kurang dari 500, dan digit berbeda.</strong> Ratusan berasal dari 1–4, satuan dari 2, 4, atau 6. Dengan satuan 2 atau 4 tersisa 3 pilihan ratusan. Dengan satuan 6 tersisa 4. Untuk tiap pasangan ratusan dan satuan masih ada 4 pilihan puluhan.</li>
            </ul>
            <Formula
              math={String.raw`(3\cdot4)+(3\cdot4)+(4\cdot4)=40`}
              explanation="Ketiga suku berturut-turut menghitung kasus satuan 2, 4, dan 6. Faktor pertama di setiap suku menghitung pilihan ratusan dan faktor kedua menghitung pilihan puluhan."
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "metode-dan-rumus-kaidah-pencacahan-dan-perkalian",
      title: "Metode dan rumus kaidah pencacahan dan perkalian",
      body: (
        <>
          <h3>Permutasi mempertimbangkan urutan</h3>
          <p>Gunakan permutasi ketika dua urutan menghasilkan susunan yang berbeda, seperti menukar ketua dan sekretaris. Faktorial <InlineMath math="n!" /> mengalikan semua bilangan bulat positif dari 1 sampai n, dengan <InlineMath math="0!=1" />.</p>
          <Formula
            math={String.raw`P(n,r)=\frac{n!}{(n-r)!},\quad 0\le r\le n,\qquad P(n,n)=n!`}
            explanation={[
              ["P(n,r)", "jumlah susunan terurut dengan memilih r objek berbeda dari n objek"],
              ["n", "jumlah objek yang tersedia"],
              ["r", "jumlah objek yang dipilih"],
              ["n-r", "jumlah objek yang tidak dipilih"],
              ["!", "faktorial. Untuk 0! nilainya 1."],
              ["P(n,n)", "jumlah susunan ketika semua objek dipakai"],
            ]}
          />
          <WorkedExample title="Berbaris untuk foto dan memilih pengurus" question="Berapa cara 5 anak berbaris? Berapa cara memilih ketua, sekretaris, dan bendahara dari 7 orang?">
            <p>Untuk barisan, kelima posisi berbeda dan semua anak dipakai. Untuk pengurus, cukup isi 3 jabatan berbeda. Karena jabatan dapat bertukar, urutan tetap diperhatikan.</p>
            <Formula
              math={String.raw`5!=5\cdot4\cdot3\cdot2\cdot1=120,\qquad P(7,3)=\frac{7!}{4!}=210`}
              explanation={[
                ["5!", "faktorial lima, yaitu jumlah susunan untuk lima anak"],
                ["P(7,3)", "jumlah cara mengisi tiga jabatan berbeda dari tujuh orang"],
                ["4!", "faktorial jumlah orang yang tidak dipilih untuk mengisi jabatan"],
              ]}
            />
          </WorkedExample>
          <p>Jika ada objek identik, bagi jumlah susunan awal dengan faktorial jumlah objek di tiap kelompok identik. Untuk susunan melingkar, susunan yang hanya berbeda karena diputar dihitung sama. Susunan bayangan cermin dihitung berbeda.</p>
          <Formula
            math={String.raw`\text{Objek identik: }\frac{n!}{r_1!\,r_2!\cdots r_m!},\qquad \text{Susunan melingkar: }(n-1)!`}
            explanation={[
              ["n", "total objek yang disusun"],
              ["m", "jumlah kelompok objek pada kasus objek identik"],
              ["r_i", "jumlah objek identik pada kelompok ke-i"],
              ["n-1", "jumlah objek berbeda yang masih bisa diatur setelah satu posisi ditetapkan"],
              ["!", "faktorial"],
            ]}
          />
          <WorkedExample title="Huruf MATAMU dan susunan melingkar" question="Berapa susunan kata MATAMU? Berapa cara 5 anak duduk mengelilingi api unggun?">
            <p>MATAMU punya 6 huruf dengan 2 M dan 2 A. Menukar huruf identik tidak menghasilkan susunan baru. Di sekitar api unggun, tetapkan posisi satu anak agar putaran tidak dihitung berulang, lalu susun 4 anak lain.</p>
            <Formula
              math={String.raw`\frac{6!}{2!\,2!}=180,\qquad (5-1)!=4!=24`}
              explanation={[
                ["6!", "faktorial jumlah huruf pada MATAMU"],
                [String.raw`2!\,2!`, "faktor pembagi untuk dua huruf M identik dan dua huruf A identik"],
                ["(5-1)!", "faktorial sisa empat anak setelah posisi satu anak ditetapkan"],
              ]}
            />
          </WorkedExample>
          <h3>Kombinasi memilih kelompok</h3>
          <p>Pada kombinasi, memilih A lalu B menghasilkan kelompok yang sama dengan memilih B lalu A. Karena setiap pilihan r orang bisa diurutkan dalam <InlineMath math="r!" /> cara, bagilah permutasi dengan <InlineMath math="r!" />.</p>
          <Formula
            math={String.raw`\binom nr=\frac{n!}{r!(n-r)!},\quad 0\le r\le n`}
            explanation={[
              [String.raw`\binom nr`, "jumlah cara memilih r objek dari n objek tanpa memperhatikan urutan"],
              ["n", "jumlah objek yang tersedia"],
              ["r", "jumlah objek yang dipilih"],
              ["n-r", "jumlah objek yang tidak dipilih"],
              ["!", "faktorial"],
            ]}
          />
          <p>Memilih 0 orang atau semua orang masing-masing memiliki satu cara. Memilih satu orang dari n orang memiliki n cara. Jika r lebih besar dari n, pemilihan tanpa pengulangan mustahil.</p>
          <WorkedExample title="Memilih anggota tim tanpa pengulangan" question="Dari 7 siswa, pilih 3 anggota tim tanpa jabatan. Berapa pilihan tim?">
            <p>Karena ketiganya setara, gunakan kombinasi. Ada 210 susunan terurut, tetapi tiap tim dihitung 3! = 6 kali di dalamnya.</p>
            <Formula
              math={String.raw`\binom73=\frac{7!}{3!4!}=\frac{210}{6}=35`}
              explanation={[
                [String.raw`\binom73`, "jumlah cara memilih tiga anggota dari tujuh siswa"],
                ["210", "jumlah susunan terurut ketika urutan anggota diperhitungkan"],
                ["3!", "faktorial yang bernilai 6, yaitu jumlah urutan yang dimiliki setiap tim"],
                ["4!", "faktorial jumlah siswa yang tidak dipilih"],
              ]}
            />
          </WorkedExample>
          <h3>Kombinasi dengan pengulangan</h3>
          <p>Jika r barang dipilih dari n jenis dan tiap jenis boleh diambil berulang, catat jumlah tiap jenis. Bayangkan r tanda untuk barang dan n − 1 pemisah antarjenis. Susunan tanda dan pemisah merepresentasikan satu pilihan.</p>
          <Formula
            math={String.raw`\binom{n+r-1}{r}=\binom{n+r-1}{n-1}`}
            explanation={[
              ["n", "jumlah jenis barang yang tersedia, minimal satu jenis"],
              ["r", "jumlah barang yang dipilih"],
              ["n-1", "jumlah pemisah antarjenis"],
              ["n+r-1", "jumlah posisi untuk tanda barang dan pemisah"],
              [String.raw`\binom{n+r-1}{r}`, "jumlah cara memilih posisi r tanda barang"],
              [String.raw`\binom{n+r-1}{n-1}`, "jumlah cara memilih posisi n − 1 pemisah, yang menghasilkan hitungan sama"],
            ]}
          />
          <p>Prinsip yang sama bisa menghitung banyak pembagian barang ketika jumlah tiap kelompok boleh nol. <LessonSource href="https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/ab25d455ea076eb6a9c6a57f91347486_MIT18_600F19_lec15.pdf">Metode tanda dan pemisah dari MIT OpenCourseWare</LessonSource></p>
          <Formula
            math={String.raw`x_1+\cdots+x_r=n,\qquad \text{banyak solusi}=\binom{n+r-1}{n}`}
            explanation={[
              ["x_i", "jumlah barang pada kelompok ke-i, berupa bilangan bulat nonnegatif"],
              ["r", "jumlah kelompok yang dibentuk, minimal satu kelompok"],
              ["n", "jumlah barang yang dibagi ke seluruh kelompok"],
              [String.raw`\binom{n+r-1}{n}`, "jumlah cara menempatkan n tanda barang di antara r − 1 pemisah"],
            ]}
          />
          <WorkedExample title="Memilih minuman dengan pengulangan" question="Berapa cara membeli 4 minuman dari 3 jenis jika satu jenis boleh dipilih berkali-kali dan urutan tidak penting?">
            <p>Gunakan 4 tanda minuman dan 2 pemisah. Sebagai contoh, dua tanda sebelum pemisah pertama dan dua setelah pemisah terakhir berarti 2 minuman jenis pertama, 0 jenis kedua, dan 2 jenis ketiga.</p>
            <Formula
              math={String.raw`\binom{3+4-1}{4}=\binom64=15`}
              explanation="Ada 6 posisi, terdiri dari 4 tanda minuman dan 2 pemisah untuk 3 jenis. Memilih 4 posisi untuk tanda minuman menentukan dua posisi pemisah yang tersisa."
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "peluang-dasar",
      title: "Peluang dasar",
      body: (
        <>
          <p>Ruang sampel <InlineMath math="S" /> mencakup semua hasil yang mungkin. Kejadian <InlineMath math="A" /> adalah bagian dari ruang sampel yang memenuhi syarat. Untuk hasil yang sama mungkin, peluang adalah perbandingan jumlah hasil yang memenuhi syarat terhadap jumlah hasil yang tersedia.</p>
          <Formula
            math={String.raw`P(A)=\frac{n(A)}{n(S)},\qquad P(A^c)=1-P(A)`}
            explanation={[
              ["A", "kejadian yang sedang dihitung"],
              ["S", "ruang sampel yang berisi semua hasil yang mungkin"],
              ["n(A)", "jumlah hasil yang memenuhi A"],
              ["n(S)", "jumlah semua hasil yang sama mungkin"],
              ["P(A)", "peluang A terjadi (tanpa satuan)"],
              ["A^c", "komplemen A, yaitu kejadian A tidak terjadi"],
              ["P(A^c)", "peluang A tidak terjadi (tanpa satuan)"],
            ]}
          />
          <p>Rumus perbandingan berlaku jika semua titik sampel sama mungkin. Pada dadu adil, masing-masing muka berpeluang 1/6. Kejadian mendapat bilangan lebih dari 4 terdiri dari 5 dan 6, sehingga peluangnya 2/6 = 1/3 dan peluang komplemennya 2/3.</p>
          <LessonFigure
            src={dice}
            alt="Dua dadu enam sisi dengan muka bernilai enam terlihat di atas."
            width={1280}
            height={960}
            caption="Dua dadu adil menghasilkan 36 pasangan terurut jika setiap lemparan saling bebas."
            credit="Joy Shrader, Wikimedia Commons (CC0)"
            source="https://commons.wikimedia.org/wiki/File:Double-six-dice.jpg"
          />
        </>
      ),
    },
    {
      id: "peluang-kejadian-majemuk",
      title: "Peluang kejadian majemuk",
      body: (
        <>
          <h3>Gabungan, atau A atau B</h3>
          <p>Gabungan mencakup hasil yang memenuhi A, B, atau keduanya. Kurangi peluang irisan supaya hasil yang memenuhi kedua kejadian hanya dihitung sekali. Pada kejadian saling lepas, irisannya kosong.</p>
          <Formula
            math={String.raw`P(A\cup B)=P(A)+P(B)-P(A\cap B)`}
            explanation={[
              ["A", "kejadian pertama"],
              ["B", "kejadian kedua"],
              ["P(A)", "peluang kejadian A"],
              ["P(B)", "peluang kejadian B"],
              [String.raw`P(A\cup B)`, "peluang sedikitnya satu dari A atau B terjadi"],
              [String.raw`P(A\cap B)`, "peluang A dan B terjadi bersama, dikurangi agar tidak dihitung dua kali"],
            ]}
          />
          <WorkedExample title="Gabungan yang saling lepas dan yang beririsan" question="Pada satu lemparan dadu adil, berapa peluang mendapat 2 atau ganjil? Berapa peluang mendapat genap atau prima?">
            <p>Kejadian mendapat 2 dan mendapat ganjil saling lepas. Gabungannya adalah 1, 2, 3, dan 5, jadi peluangnya 4/6 = 2/3.</p>
            <p>Hasil genap adalah 2, 4, dan 6. Hasil prima adalah 2, 3, dan 5. Angka 2 termasuk keduanya, sehingga dikurangi sekali.</p>
            <Formula
              math={String.raw`P(\text{genap atau prima})=\frac36+\frac36-\frac16=\frac56`}
              explanation={[
                ["P", "peluang kejadian yang ditulis di dalam kurung"],
                [String.raw`\frac36`, "peluang muncul angka genap, sama besar dengan peluang muncul angka prima"],
                [String.raw`\frac16`, "peluang angka 2, satu-satunya muka yang sekaligus genap dan prima"],
              ]}
            />
          </WorkedExample>
          <h3>Irisan, kejadian bebas, dan peluang bersyarat</h3>
          <p>Irisan memuat hasil yang memenuhi kedua kejadian. Jika B tidak berubah peluangnya saat diketahui A terjadi, keduanya saling bebas. Jika A dan B saling lepas dan masing-masing berpeluang positif, A justru membuat B mustahil.</p>
          <Formula
            math={String.raw`\begin{aligned}
              P(B\mid A)&=\frac{P(A\cap B)}{P(A)},\quad P(A)>0\\
              P(A\cap B)&=P(A)P(B\mid A)\\
              \text{Jika saling bebas:}\quad P(A\cap B)&=P(A)P(B)
            \end{aligned}`}
            explanation={[
              ["A", "kejadian yang dijadikan syarat"],
              ["B", "kejadian yang peluangnya ingin diketahui"],
              ["P(A)", "peluang syarat A terjadi, harus lebih besar dari nol untuk peluang bersyarat"],
              ["P(B)", "peluang B sebelum informasi tentang A diketahui"],
              [String.raw`P(B\mid A)`, "peluang B ketika A sudah diketahui terjadi"],
              [String.raw`P(A\cap B)`, "peluang A dan B terjadi bersama"],
            ]}
          />
          <WorkedExample title="Kejadian bebas dan komplemen" question="Peluang Andi lulus 0,8 dan peluang Budi lulus 0,7. Jika keduanya saling bebas, berapa peluang Andi lulus dan Budi tidak lulus?">
            <p>Peluang Budi tidak lulus adalah 1 − 0,7 = 0,3. Karena diasumsikan saling bebas, kalikan peluang Andi lulus dengan peluang komplemen Budi.</p>
            <Formula
              math={String.raw`0{,}8\cdot0{,}3=0{,}24=24\%`}
              explanation="Angka 0,8 adalah peluang Andi lulus. Angka 0,3 adalah peluang Budi tidak lulus. Karena kedua kejadian saling bebas, peluang keduanya terjadi bersama diperoleh dengan mengalikan kedua angka."
            />
          </WorkedExample>
          <WorkedExample title="Dua bola tanpa pengembalian" question="Kotak berisi 3 bola merah dan 2 bola biru. Ambil dua bola secara acak tanpa pengembalian. Hitung peluang bola kedua biru jika bola pertama merah, lalu hitung peluang urutan merah–biru.">
            <p>Setelah satu merah diambil, ada 4 bola tersisa, 2 di antaranya biru. Untuk peluang urutan merah–biru, hitung tahap pertama dari 5 bola dan tahap kedua dari 4 bola bersyarat.</p>
            <Formula
              math={String.raw`P(B_2\mid M_1)=\frac24=\frac12,\qquad P(M_1\cap B_2)=\frac35\cdot\frac24=\frac3{10}`}
              explanation={[
                ["M_1", "kejadian bola pertama merah"],
                ["B_2", "kejadian bola kedua biru"],
                [String.raw`P(B_2\mid M_1)`, "peluang bola kedua biru ketika bola pertama diketahui merah. Masih ada dua biru dari empat bola."],
                [String.raw`P(M_1\cap B_2)`, "peluang urutan merah lalu biru, termasuk peluang 3 dari 5 untuk tahap pertama"],
              ]}
            />
            <p>Peluang bersyarat 1/2 berlaku ketika merah pertama sudah diketahui. Peluang urutan merah–biru 3/10 masih memasukkan syarat bahwa merah harus terambil pada tahap pertama.</p>
          </WorkedExample>
          <ProbabilityDemo />
          <p><LessonSource href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf">MIT OpenCourseWare tentang peluang dan pencacahan</LessonSource></p>
        </>
      ),
    },
    {
      id: "penerapan-dalam-kehidupan-sehari-hari",
      title: "Penerapan dalam kehidupan sehari-hari",
      body: <p>Saat memilih anggota tim proyek tanpa jabatan, gunakan kombinasi karena urutan nama tidak mengubah tim. Jika setiap orang menempati peran berbeda, gunakan permutasi. Pada pemeriksaan barang, pengambilan sampel tanpa pengembalian mengubah jumlah barang yang tersisa. Jika kelompok awal berisi 3 kabel cacat dan 2 kabel baik, setelah satu kabel cacat terambil, peluang kabel baik pada pemeriksaan berikutnya menjadi 2 dari 4.</p>,
    },
  ],
};
