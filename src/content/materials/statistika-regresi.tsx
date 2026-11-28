import { InlineMath } from "react-katex";
import image from "../../assets/images/regression-linear.png";
import scatter from "../../assets/images/materials/regression-scatter.png";
import { Formula, FormulaNotes, LessonFigure, LessonSource, WorkedExample } from "../../components/materials/LessonElements";
import RegressionDemo from "../../components/materials/RegressionDemo";
import { learningScores } from "./regression-data";
import type { Material } from "./types";

export const statistikaRegresi: Material = {
  slug: "statistika-regresi",
  title: "Statistika Regresi",
  status: "published",
  description: "Pelajari regresi linear kelas 12 SMK melalui diagram pencar, perhitungan Pearson dan R², grafik prediksi interaktif, praktik Excel, dan contoh machine learning.",
  hook: "Jika lima siswa belajar dengan durasi berbeda, bisakah kita memperkirakan nilai siswa keenam? Regresi membantu membuat perkiraan dari pola data dan menunjukkan batasnya.",
  image: { src: image, width: 600, height: 480 },
  publication: {
    date: "2024-11-23",
    label: "Nov 23, 2024",
    author: "Muhammad Naufal Rafa Al As'ad",
    authorUrl: "https://naufalrafa.my.id",
  },
  sections: [
    {
      id: "konsep-dasar-statistika-regresi",
      title: "Konsep dasar statistika regresi",
      body: (
        <>
          <p>Regresi membentuk model untuk memperkirakan nilai suatu variabel berdasarkan variabel lain. <strong>Regresi linear sederhana</strong> memakai satu variabel bebas sebagai prediktor dan satu variabel terikat sebagai respons. Garisnya merangkum pola banyak titik sehingga kita bisa membuat perkiraan yang dapat diperiksa kembali terhadap data.</p>
          <p><strong>Data bivariat</strong> terdiri dari pasangan data dari objek atau periode yang sama. Pada contoh ini, <InlineMath math="x" /> adalah lama belajar dalam jam, <InlineMath math="y" /> adalah nilai ujian dalam poin, dan <InlineMath math="n" /> adalah jumlah pasangan siswa.</p>
          <h3>Membaca diagram pencar</h3>
          <p>Letakkan variabel bebas pada sumbu horizontal dan respons pada sumbu vertikal. Pola naik menunjukkan kecenderungan positif dan pola turun menunjukkan kecenderungan negatif. Periksa apakah pola mendekati garis lurus, membentuk kurva, atau memiliki pencilan yang jauh dari titik lain.</p>
          <LessonFigure
            src={scatter}
            alt="Titik-titik pada diagram pencar mengelompok di sekitar garis regresi yang menanjak."
            width={1736}
            height={1304}
            caption="Garis merangkum tren data yang titiknya tetap tersebar."
            credit="Greenkiwibird, Wikimedia Commons (CC0)"
            source="https://commons.wikimedia.org/wiki/File:Scatterplot_with_simple_line_regression.png"
          />
          <p>Pola naik bisa muncul karena faktor lain, seperti pemahaman awal. Korelasi hanya merangkum hubungan linear. Nilai mendekati nol masih memungkinkan adanya pola melengkung. <LessonSource href="https://online.stat.psu.edu/stat200/Lesson12">Penn State STAT 200</LessonSource></p>
        </>
      ),
    },
    {
      id: "rumus-perhitungan-regresi",
      title: "Rumus perhitungan regresi",
      body: (
        <>
          <h3>Garis regresi dan residu</h3>
          <Formula
            math={String.raw`\hat{y}=a+bx,\qquad e_i=y_i-\hat{y}_i,\qquad \mathrm{SSE}=\sum_{i=1}^{n} e_i^2`}
            explanation={[
              ["x", "lama belajar (jam)"],
              ["a", "intersep atau prediksi nilai ketika lama belajar 0 jam (poin)"],
              ["b", "perubahan nilai prediksi per tambahan satu jam belajar (poin per jam)"],
              [String.raw`\hat{y}`, "nilai prediksi (poin)"],
              [String.raw`\hat{y}_i`, "nilai prediksi untuk siswa ke-i (poin)"],
              ["y_i", "nilai aktual siswa ke-i (poin)"],
              ["e_i", "residu siswa ke-i atau selisih nilai aktual dan prediksi (poin)"],
              ["i", "nomor pasangan data"],
              ["n", "jumlah pasangan data"],
              [String.raw`\sum_{i=1}^n`, "jumlahkan dari pasangan pertama sampai pasangan ke-n"],
              [String.raw`\mathrm{SSE}`, "jumlah kuadrat semua residu (poin²)"],
            ]}
          />
          <p>Gradien <InlineMath math="b" /> menyatakan perubahan nilai prediksi tiap tambahan satu satuan <InlineMath math="x" />. Intersep <InlineMath math="a" /> adalah prediksi untuk <InlineMath math="x=0" /> dan hanya bermakna secara praktis jika nol masuk akal dalam konteks. Residu positif menandakan nilai aktual berada di atas garis. Metode kuadrat terkecil memilih garis dengan SSE terkecil. Penguadratan mencegah residu positif dan negatif saling meniadakan. Garis dengan intersep melewati titik rata-rata data.</p>
          <h3>Menghitung gradien dan intersep</h3>
          <Formula
            math={String.raw`\bar{x}=\frac{\sum x_i}{n},\quad \bar{y}=\frac{\sum y_i}{n},\qquad b=\frac{SS_{xy}}{SS_{xx}},\quad a=\bar{y}-b\bar{x}`}
            explanation={[
              ["x_i", "lama belajar siswa ke-i (jam)"],
              ["y_i", "nilai siswa ke-i (poin)"],
              [String.raw`\bar{x}`, "rata-rata lama belajar (jam)"],
              [String.raw`\bar{y}`, "rata-rata nilai (poin)"],
              ["n", "jumlah pasangan data"],
              [String.raw`\sum`, "penjumlahan untuk semua pasangan data"],
              ["SS_{xy}", "jumlah hasil kali selisih x dan y dari rata-ratanya (jam × poin)"],
              ["SS_{xx}", "jumlah kuadrat selisih x dari rata-ratanya (jam²)"],
              ["b", "gradien (poin per jam)"],
              ["a", "intersep (poin)"],
            ]}
          />
          <Formula
            math={String.raw`\begin{aligned}
              SS_{xx}&=\sum (x_i-\bar{x})^2=\sum x_i^2-\frac{(\sum x_i)^2}{n}\\
              SS_{yy}&=\sum (y_i-\bar{y})^2=\sum y_i^2-\frac{(\sum y_i)^2}{n}\\
              SS_{xy}&=\sum(x_i-\bar{x})(y_i-\bar{y})=\sum x_i y_i-\frac{(\sum x_i)(\sum y_i)}{n}
            \end{aligned}`}
            explanation={[
              ["SS_{xx}", "jumlah kuadrat selisih lama belajar dari rata-ratanya (jam²)"],
              ["SS_{yy}", "jumlah kuadrat selisih nilai dari rata-ratanya (poin²)"],
              ["SS_{xy}", "jumlah hasil kali kedua selisih tersebut untuk setiap siswa (jam × poin)"],
              [String.raw`x_i-\bar{x}`, "selisih lama belajar siswa ke-i dari rata-rata (jam)"],
              [String.raw`y_i-\bar{y}`, "selisih nilai siswa ke-i dari rata-rata (poin)"],
              ["n", "jumlah pasangan data"],
              [String.raw`\sum`, "penjumlahan untuk semua pasangan data"],
            ]}
          />
          <p>Gunakan kolom <InlineMath math="x,\ y,\ x^2,\ y^2,\ xy" /> untuk membantu menjumlahkan data. Gradien hanya bisa dihitung jika nilai <InlineMath math="x" /> bervariasi sehingga <InlineMath math="SS_{xx}>0" />. Kamu juga bisa menghitung langsung dari jumlah kolom.</p>
          <Formula
            math={String.raw`b=\frac{n\sum x_i y_i-(\sum x_i)(\sum y_i)}{n\sum x_i^2-(\sum x_i)^2},\qquad a=\frac{\sum y_i-b\sum x_i}{n}`}
            explanation={[
              ["a", "intersep (poin)"],
              ["b", "gradien (poin per jam)"],
              ["n", "jumlah pasangan data"],
              [String.raw`\sum x_i`, "total lama belajar (jam)"],
              [String.raw`\sum y_i`, "total nilai (poin)"],
              [String.raw`\sum x_i y_i`, "jumlah hasil kali lama belajar dan nilai siswa yang sama (jam × poin)"],
              [String.raw`\sum x_i^2`, "jumlah kuadrat lama belajar tiap siswa (jam²)"],
              [String.raw`(\sum x_i)^2`, "kuadrat dari total lama belajar seluruh siswa (jam²)"],
            ]}
          />
          <h3>Korelasi Pearson dan koefisien determinasi</h3>
          <Formula
            math={String.raw`r=\frac{SS_{xy}}{\sqrt{SS_{xx}SS_{yy}}},\qquad R^2=r^2=1-\frac{\mathrm{SSE}}{SS_{yy}},\qquad KD=R^2\times100\%`}
            explanation={[
              ["r", "koefisien korelasi Pearson (tanpa satuan)"],
              ["R^2", "proporsi variasi nilai yang dijelaskan oleh model (tanpa satuan)"],
              ["KD", "koefisien determinasi dalam persen (%)"],
              ["SS_{xx}", "jumlah kuadrat selisih lama belajar dari rata-rata (jam²)"],
              ["SS_{yy}", "jumlah kuadrat selisih nilai dari rata-rata (poin²)"],
              ["SS_{xy}", "jumlah hasil kali kedua selisih dari rata-rata (jam × poin)"],
              [String.raw`\mathrm{SSE}`, "jumlah kuadrat residu model (poin²)"],
            ]}
          />
          <p>Korelasi <InlineMath math="r" /> berada di antara −1 dan 1 serta memerlukan kedua variabel bervariasi. Tanda menunjukkan arah, sedangkan nilai mutlak menunjukkan kekuatan pola linear. Sebagai pedoman latihan, gunakan batas 0,2, 0,4, 0,6, dan 0,8 secara berurutan untuk kategori sangat lemah hingga sangat kuat. Kategori ini bukan batas universal.</p>
          <p>Kesetaraan <InlineMath math="R^2=r^2" /> berlaku untuk regresi linear sederhana kuadrat terkecil dengan intersep pada data yang dipakai memasang model, dengan <InlineMath math="SS_{yy}>0" />. Nilai <InlineMath math="R^2" /> menyatakan proporsi variasi pada data yang dijelaskan oleh model. Misalnya, <InlineMath math="r=0{,}82" /> menghasilkan 67,24% variasi yang dijelaskan. Angka itu tidak mengukur sebab-akibat atau ketepatan prediksi pada data baru.</p>
          <WorkedExample title="Contoh soal: jam belajar dan nilai ujian" question="Tentukan garis regresi, prediksi untuk 3,5 dan 6 jam, residu siswa yang belajar 3 jam, serta korelasi dan koefisien determinasi. Data berikut dibuat untuk ilustrasi.">
            <div className="max-w-full overflow-x-auto">
              <table className="w-full min-w-64 text-right text-sm">
                <caption className="mb-2 text-left">Perhitungan untuk lima pasangan data</caption>
                <thead><tr className="border-b border-gray-300">
                  <th scope="col" className="p-1">Jam (x)</th><th scope="col" className="p-1">Nilai (y)</th>
                  <th scope="col" className="p-1">x²</th><th scope="col" className="p-1">y²</th><th scope="col" className="p-1">xy</th>
                </tr></thead>
                <tbody>{learningScores.map(([x, y]) => (
                  <tr key={x} className="border-b border-gray-100">
                    <th scope="row" className="p-1 font-normal">{x}</th><td className="p-1">{y}</td><td className="p-1">{x * x}</td>
                    <td className="p-1">{y * y}</td><td className="p-1">{x * y}</td>
                  </tr>
                ))}</tbody>
                <tfoot><tr className="border-t border-gray-300 font-semibold">
                  <th scope="row" className="p-1">Σx = 15</th><td className="p-1">300</td><td className="p-1">55</td>
                  <td className="p-1">18.250</td><td className="p-1">945</td>
                </tr></tfoot>
              </table>
            </div>
            <p>Gunakan model garis dengan satu prediktor. Dari jumlah pada tabel, rata-rata jam adalah 3 dan rata-rata nilai 60. Hitung jumlah kuadrat dan hasil kali selisih.</p>
            <Formula
              math={String.raw`\begin{aligned}
                SS_{xx}&=55-15^2/5=10\\
                SS_{yy}&=18250-300^2/5=250\\
                SS_{xy}&=945-(15)(300)/5=45
              \end{aligned}`}
              explanation={[
                ["SS_{xx}", "jumlah kuadrat selisih lama belajar dari rata-rata (jam²)"],
                ["SS_{yy}", "jumlah kuadrat selisih nilai dari rata-rata (poin²)"],
                ["SS_{xy}", "jumlah hasil kali kedua selisih dari rata-rata (jam × poin)"],
                ["5", "jumlah pasangan data. Angka 55, 15, 18.250, 300, dan 945 berasal dari jumlah kolom tabel."],
              ]}
            />
            <Formula
              math={String.raw`b=\frac{45}{10}=4{,}5,\quad a=60-4{,}5(3)=46{,}5,\quad \hat y=46{,}5+4{,}5x`}
              explanation={[
                [String.raw`\hat y`, "nilai ujian yang diprediksi (poin)"],
                ["x", "lama belajar (jam)"],
                ["a", "intersep 46,5, yaitu nilai prediksi saat lama belajar 0 jam (poin)"],
                ["b", "gradien 4,5, yaitu kenaikan prediksi per tambahan satu jam belajar (poin per jam)"],
                ["3", "rata-rata lama belajar (jam)"],
                ["60", "rata-rata nilai (poin)"],
                ["45", "hasil SSxy yang dipakai sebagai pembilang gradien"],
                ["10", "hasil SSxx yang dipakai sebagai penyebut gradien"],
              ]}
            />
            <p>Setiap tambahan satu jam berkaitan dengan kenaikan prediksi 4,5 poin. Untuk 3,5 jam, substitusi memberi <strong>62,25 poin</strong>. Ini interpolasi karena 3,5 berada dalam rentang 1–5 jam. Untuk 6 jam, hasilnya <strong>73,5 poin</strong>. Ini ekstrapolasi sehingga tren masih perlu diuji di luar rentang tersebut. Pada 3 jam, prediksi 60 dan nilai aktual 65, sehingga residunya 5 poin.</p>
            <Formula
              math={String.raw`r=\frac{45}{\sqrt{10\cdot250}}=0{,}90,\qquad R^2=0{,}81,\qquad KD=81\%`}
              explanation={[
                ["r", "koefisien korelasi Pearson. Angka 45, 10, dan 250 berasal dari SSxy, SSxx, dan SSyy."],
                ["R^2", "proporsi variasi yang dijelaskan, yaitu kuadrat dari 0,90"],
                ["KD", "persentase variasi yang dijelaskan (%)"],
              ]}
            />
            <p>Hubungan linearnya positif dan sangat kuat menurut pedoman latihan. Model menjelaskan 81% variasi nilai pada kumpulan data ini.</p>
          </WorkedExample>
          <RegressionDemo />
          <h3>Praktik regresi dengan Microsoft Excel</h3>
          <ol className="list-decimal space-y-2 pl-6 text-sm">
            <li>Ambil minimal 10 pasangan data dari <LessonSource href="https://www.bps.go.id/">Badan Pusat Statistik</LessonSource>. Contohnya jumlah penduduk dan jumlah sekolah per kabupaten/kota di Jawa Timur. Gunakan periode, wilayah, dan satuan yang konsisten, lalu catat tautan tabel aslinya.</li>
            <li>Isi kolom B dengan nilai x dan kolom C dengan nilai y. Pilih B2:C11, buat <em>Scatter</em>, tambahkan <em>Linear Trendline</em>, dan tampilkan persamaan serta R².</li>
            <li>Hitung intersep di F2 dengan <code>=INTERCEPT(C2:C11,B2:B11)</code>, gradien di F3 dengan <code>=SLOPE(C2:C11,B2:B11)</code>, korelasi dengan <code>=CORREL(B2:B11,C2:C11)</code>, dan R² dengan <code>=RSQ(C2:C11,B2:B11)</code>. Sesuaikan pemisah argumen dengan pengaturan Excel.</li>
            <li>Isi D2 dengan <code>=$F$2+$F$3*B2</code> dan E2 dengan <code>=C2-D2</code>, lalu salin ke bawah. Sel koefisien menjaga presisi perhitungan. Format R² sebagai persen untuk membaca KD.</li>
            <li>Rangkum pertanyaan, sumber, tabel, grafik, dan interpretasi gradien, korelasi, serta R². Untuk format pada draf latihan guru, gunakan PDF 2–4 halaman dengan nama <code>Kelas_Nama_RegresiLinear.pdf</code>.</li>
          </ol>
          <FormulaNotes explanation={[
            [String.raw`\texttt{B2:B11}`, "rentang lama belajar atau nilai variabel bebas lain yang kamu gunakan"],
            [String.raw`\texttt{C2:C11}`, "rentang nilai aktual variabel terikat"],
            [String.raw`\texttt{\$F\$2}`, "sel intersep yang tetap saat rumus disalin ke bawah"],
            [String.raw`\texttt{\$F\$3}`, "sel gradien yang tetap saat rumus disalin ke bawah"],
            [String.raw`\texttt{D2}`, "sel hasil prediksi untuk baris pertama"],
            [String.raw`\texttt{E2}`, "sel residu untuk baris pertama"],
          ]} />
          <p><LessonSource href="https://support.microsoft.com/en-us/excel/statistical-functions-reference">Referensi fungsi statistik Microsoft Excel</LessonSource></p>
          <h3>Latihan mandiri</h3>
          <ol className="list-decimal space-y-2 pl-6 text-sm">
            <li>
              Gunakan model berikut untuk menghitung prediksi saat x bernilai 10.000. Jelaskan arti gradiennya.
              <Formula
                math={String.raw`\hat y=125+0{,}003x`}
                explanation={[
                  [String.raw`\hat y`, "nilai prediksi pada latihan ini"],
                  ["x", "masukan model"],
                  ["125", "intersep atau prediksi saat x bernilai 0"],
                  ["0{,}003", "kenaikan prediksi setiap x bertambah satu satuan"],
                ]}
              />
            </li>
            <li>
              Tentukan arah, kategori kekuatan, dan koefisien determinasi dari nilai berikut.
              <Formula math="r=-0{,}71" explanation={[["r", "koefisien korelasi Pearson (tanpa satuan)"]]} />
            </li>
            <li>Jika x pada data berkisar 10–50, golongkan prediksi untuk x sebesar 25 dan 70.</li>
          </ol>
          <details className="rounded-lg border border-gray-200 bg-white p-4">
            <summary className="cursor-pointer font-medium">Lihat pembahasan latihan</summary>
            <ol className="mt-2 list-decimal space-y-2 pl-6 text-sm">
              <li>125 + 0,003 × 10.000 = 155. Setiap kenaikan satu satuan x berkaitan dengan kenaikan prediksi sebesar 0,003.</li>
              <li>Tanda negatif menunjukkan arah menurun. Nilai mutlak 0,71 tergolong kuat. KD = (−0,71)² × 100% = 50,41%.</li>
              <li>25 termasuk rentang data sehingga merupakan interpolasi. 70 di luar rentang sehingga merupakan ekstrapolasi.</li>
            </ol>
          </details>
        </>
      ),
    },
    {
      id: "penerapan-pada-machine-learning",
      title: "Penerapan pada Machine Learning / Kecerdasan Artifisial",
      body: (
        <>
          <p>Dalam pembelajaran mesin terawasi, model belajar dari contoh yang sudah memiliki label, seperti jam belajar dan nilai aktual. Regresi linear merupakan salah satu metode untuk memprediksi angka. Kelima pasangan sebelumnya dipakai untuk menghitung koefisien model. Hasilnya kemudian dinilai dengan data uji yang tidak dipakai untuk menentukan koefisien.</p>
          <WorkedExample title="Uji model pada dua siswa baru" question="Gunakan garis yang sama untuk memprediksi nilai dua siswa ilustratif. Siswa pertama belajar 2,5 jam dan mendapat 60 poin. Siswa kedua belajar 4,5 jam dan mendapat 65 poin.">
            <Formula
              math={String.raw`\begin{aligned}
                \hat y_1&=46{,}5+4{,}5(2{,}5)=57{,}75\\
                \hat y_2&=46{,}5+4{,}5(4{,}5)=66{,}75\\
                \mathrm{MSE}&=\frac{(60-57{,}75)^2+(65-66{,}75)^2}{2}=4{,}0625
              \end{aligned}`}
              explanation={[
                [String.raw`\hat y_1`, "nilai prediksi peserta uji pertama (poin)"],
                [String.raw`\hat y_2`, "nilai prediksi peserta uji kedua (poin)"],
                ["46{,}5", "intersep dari data latih (poin)"],
                ["4{,}5", "gradien dari data latih (poin per jam)"],
                ["2{,}5", "lama belajar peserta uji pertama (jam)"],
                ["4{,}5(4{,}5)", "gradien dikalikan lama belajar peserta uji kedua, yaitu 4,5 jam"],
                ["60", "nilai aktual peserta uji pertama (poin)"],
                ["65", "nilai aktual peserta uji kedua (poin)"],
                ["2", "jumlah pasangan data uji, sebagai pembagi"],
                [String.raw`\mathrm{MSE}`, "rata-rata kuadrat kesalahan prediksi pada data uji (poin²)"],
              ]}
            />
            <p>MSE mengukur rata-rata kuadrat kesalahan pada data uji dalam satuan poin². Dua baris ini cukup untuk menunjukkan caranya. Untuk menilai model di dunia nyata, gunakan lebih banyak data uji yang mewakili situasi penggunaannya.</p>
          </WorkedExample>
          <p><LessonSource href="https://developers.google.com/machine-learning/crash-course/linear-regression/loss">Google ML Crash Course tentang MSE</LessonSource>{" "}·{" "}<LessonSource href="https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets">Pembagian data latih dan uji</LessonSource></p>
        </>
      ),
    },
    {
      id: "penerapan-dalam-kehidupan-sehari-hari",
      title: "Penerapan dalam kehidupan sehari-hari",
      body: <p>Kantin dapat memasangkan jumlah pengunjung dan porsi yang terjual tiap hari. Dari pola tersebut, pengelola dapat memperkirakan jumlah porsi yang perlu disiapkan ketika perkiraan pengunjung berada dalam rentang biasanya. Setelah hari itu selesai, bandingkan prediksi dan penjualan aktual. Saat ada acara sekolah, gunakan data dari acara yang serupa karena pola hari biasa bisa meleset.</p>,
    },
  ],
};
