import { InlineMath } from "react-katex";
import image from "../../assets/images/transformasi.png";
import rotation from "../../assets/images/materials/geometric-rotation.svg";
import { Formula, LessonFigure, LessonSource, WorkedExample } from "../../components/materials/LessonElements";
import TransformationDemo from "../../components/materials/TransformationDemo";
import { defaultPublication, type Material } from "./types";

export const transformasiFungsi: Material = {
  slug: "transformasi-fungsi",
  title: "Transformasi Fungsi",
  status: "published",
  description: "Pelajari translasi, refleksi, rotasi, dan dilatasi kelas 12 SMK dengan rumus, contoh soal lengkap, serta grafik interaktif.",
  hook: "Saat logo digeser, dicerminkan, diputar, atau diperbesar, apa yang berubah pada koordinatnya? Aturan transformasi membantu kita memprediksi posisi setiap titik.",
  image: { src: image, width: 389, height: 310 },
  publication: defaultPublication,
  sections: [
    {
      id: "translasi",
      title: "Translasi (Perpindahan)",
      body: (
        <>
          <p>Transformasi fungsi mengubah posisi, orientasi, atau skala grafik. Kita dapat menentukan bayangan dengan mengubah input, output, atau koordinat titik. Dengan aturan ini, cukup kenali satu grafik asal untuk memperoleh banyak variasinya tanpa menghitung ulang seluruh fungsi.</p>
          <p>Translasi menggeser semua titik dengan jarak dan arah yang sama. Dari <InlineMath math="y=f(x)" />, pergeseran horizontal sebesar <InlineMath math="a" /> dan vertikal sebesar <InlineMath math="b" /> mengikuti aturan berikut.</p>
          <h3>Translasi titik</h3>
          <Formula
            math={String.raw`(x,y)\mapsto(x+a,y+b)`}
            explanation={[
              ["(x,y)", "koordinat titik pada grafik asal"],
              ["(x+a,y+b)", "koordinat titik setelah digeser"],
              ["a", "besar pergeseran horizontal (satuan)"],
              ["b", "besar pergeseran vertikal (satuan)"],
            ]}
          />
          <h3>Translasi pada fungsi <InlineMath math="f(x)" /></h3>
          <Formula
            math="g(x)=f(x-a)+b"
            explanation={[
              ["a", "besar pergeseran horizontal (satuan)"],
              ["b", "besar pergeseran vertikal (satuan)"],
              ["f", "fungsi asal"],
              ["g", "fungsi bayangan"],
              ["x-a", "input pada grafik asal yang menghasilkan bayangan di posisi x"],
            ]}
          />
          <p>Nilai a positif berarti ke kanan dan b positif berarti ke atas. Untuk melihat mengapa inputnya <InlineMath math="x-a" />, bayangkan titik asal pada 2 bergeser tiga satuan ke 5. Nilai di posisi baru 5 harus diambil dari input lama 2, yaitu 5 − 3.</p>
          <WorkedExample title="Contoh 1: geser vertikal" question="Grafik y = 2x + 8 digeser ke atas 8 satuan. Tentukan persamaan bayangannya.">
            <p>Pergeseran vertikal menambah 8 pada output untuk setiap nilai x.</p>
            <Formula
              math="g(x)=f(x)+8=(2x+8)+8=2x+16"
              explanation={[
                ["x", "koordinat horizontal yang tetap"],
                ["f(x)", "tinggi grafik asal pada posisi x"],
                ["g(x)", "tinggi grafik bayangan pada posisi x"],
                ["+8", "pergeseran ke atas sebanyak 8 satuan, ditambahkan pada fungsi asal"],
              ]}
            />
            <p>Gradien tetap 2 dan titik potong sumbu Y naik dari 8 ke 16.</p>
          </WorkedExample>
          <WorkedExample title="Contoh 2: geser horizontal" question="Grafik f(x) = x² − 4x + 3 digeser ke kanan 3 satuan. Tentukan persamaan bayangannya.">
            <p>Ganti setiap x dalam fungsi asal dengan x − 3, lalu uraikan kuadrat dan suku linear.</p>
            <Formula
              math={String.raw`\begin{aligned}
                g(x)&=f(x-3)=(x-3)^2-4(x-3)+3\\
                    &=x^2-6x+9-4x+12+3=x^2-10x+24
              \end{aligned}`}
              explanation={[
                ["x", "koordinat horizontal pada grafik bayangan"],
                ["x-3", "koordinat horizontal pada grafik asal, tiga satuan di kiri x"],
                ["f", "fungsi asal"],
                ["g", "fungsi bayangan"],
              ]}
            />
            <p>Titik potong sumbu X asal pada 1 dan 3 bergeser menjadi 4 dan 6.</p>
          </WorkedExample>
          <p><LessonSource href="https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions">OpenStax tentang transformasi fungsi</LessonSource></p>
          <TransformationDemo fixedMode="translation" />
        </>
      ),
    },
    {
      id: "refleksi",
      title: "Refleksi (Pencerminan)",
      body: (
        <>
          <p>Refleksi menempatkan bayangan pada jarak tegak lurus yang sama dari garis cermin. Untuk sumbu X, nilai output berlawanan tanda. Untuk sumbu Y, input yang dicari adalah lawan dari koordinat x yang baru.</p>
          <h3>Refleksi titik</h3>
          <Formula
            math={String.raw`\begin{aligned}
              \text{Sumbu X: }&(x,y)\mapsto(x,-y)\\
              \text{Sumbu Y: }&(x,y)\mapsto(-x,y)\\
              \text{Garis }y=x:\;&(x,y)\mapsto(y,x)\\
              \text{Garis }y=-x:\;&(x,y)\mapsto(-y,-x)\\
              \text{Garis }x=h:\;&(x,y)\mapsto(2h-x,y)\\
              \text{Garis }y=k:\;&(x,y)\mapsto(x,2k-y)
            \end{aligned}`}
            explanation={[
              ["(x,y)", "koordinat titik pada grafik asal"],
              [String.raw`\mapsto`, "tanda yang menunjukkan koordinat hasil pencerminan di sebelah kanan"],
              ["h", "posisi horizontal garis cermin vertikal x = h (satuan)"],
              ["k", "posisi vertikal garis cermin horizontal y = k (satuan)"],
            ]}
          />
          <h3>Persamaan bayangan grafik</h3>
          <Formula
            math={String.raw`\begin{aligned}
              \text{Sumbu X: }&y=-f(x)\\
              \text{Sumbu Y: }&y=f(-x)\\
              \text{Garis }y=x:\;&x=f(y)\\
              \text{Garis }y=-x:\;&x=-f(-y)\\
              \text{Garis }x=h:\;&y=f(2h-x)\\
              \text{Garis }y=k:\;&y=2k-f(x)
            \end{aligned}`}
            explanation={[
              ["f", "fungsi asal sebelum dicerminkan"],
              ["x", "koordinat horizontal pada grafik bayangan"],
              ["y", "koordinat vertikal pada grafik bayangan"],
              ["h", "posisi horizontal garis cermin vertikal x = h (satuan)"],
              ["k", "posisi vertikal garis cermin horizontal y = k (satuan)"],
            ]}
          />
          <p>Pada cermin diagonal, koordinat saling bertukar, dengan perubahan tanda untuk garis <InlineMath math="y=-x" />. Jika satu nilai x pada grafik bayangan memiliki lebih dari satu nilai y, bayangan tersebut tidak lolos uji garis vertikal. Persamaan yang menghubungkan x dan y tetap bisa ditulis.</p>
          <WorkedExample title="Contoh 3: refleksi terhadap sumbu X" question="Cerminkan grafik y = 2x² + 5x − 3 terhadap sumbu X.">
            <p>Ubah tanda semua suku karena yang berubah adalah seluruh output.</p>
            <Formula
              math="g(x)=-f(x)=-(2x^2+5x-3)=-2x^2-5x+3"
              explanation={[
                ["x", "koordinat horizontal yang tetap"],
                ["f(x)", "tinggi titik asal"],
                ["g(x)", "lawan tanda tinggi titik asal setelah dicerminkan terhadap sumbu X"],
              ]}
            />
            <p>Contohnya, titik (0, −3) berpindah ke (0, 3).</p>
          </WorkedExample>
          <WorkedExample title="Contoh 4: refleksi terhadap sumbu Y" question="Cerminkan f(x) = 2 pangkat x terhadap sumbu Y. Bagaimana bentuk grafiknya?">
            <p>Balik tanda input dan gunakan sifat pangkat negatif.</p>
            <Formula
              math={String.raw`g(x)=f(-x)=2^{-x}=\left(\frac12\right)^x`}
              explanation={[
                ["x", "koordinat horizontal pada grafik bayangan"],
                ["-x", "koordinat horizontal pada grafik asal yang berlawanan tanda dengan x"],
                ["f", "fungsi eksponensial asal"],
                ["g", "fungsi bayangan setelah dicerminkan terhadap sumbu Y"],
              ]}
            />
            <p>Grafik yang semula naik dari kiri ke kanan berubah menjadi peluruhan eksponensial. Nilai di x = 0 tetap 1.</p>
          </WorkedExample>
          <TransformationDemo fixedMode="reflection" />
        </>
      ),
    },
    {
      id: "rotasi",
      title: "Rotasi (Perputaran)",
      body: (
        <>
          <p>Rotasi memutar semua titik pada sudut yang sama terhadap suatu pusat. Untuk pusat O(0,0), jarak setiap titik ke pusat tetap. Sudut positif diukur berlawanan arah jarum jam.</p>
          <h3>Rotasi titik</h3>
          <Formula
            math={String.raw`\begin{aligned}
              x'&=x\cos\theta-y\sin\theta\\
              y'&=x\sin\theta+y\cos\theta\\[4pt]
              90^\circ &: (x,y)\mapsto(-y,x)\\
              180^\circ &: (x,y)\mapsto(-x,-y)\\
              270^\circ &: (x,y)\mapsto(y,-x)\\
              360^\circ &: (x,y)\mapsto(x,y)
            \end{aligned}`}
            explanation={[
              ["(x,y)", "koordinat titik sebelum diputar"],
              ["(x',y')", "koordinat titik sesudah diputar"],
              [String.raw`\mapsto`, "tanda yang menunjukkan koordinat hasil rotasi di sebelah kanan"],
              [String.raw`\theta`, "sudut terhadap pusat O(0,0), positif berlawanan arah jarum jam (derajat)"],
              [String.raw`\cos\theta`, "kosinus sudut rotasi (tanpa satuan)"],
              [String.raw`\sin\theta`, "sinus sudut rotasi (tanpa satuan)"],
            ]}
          />
          <h3>Persamaan bayangan grafik</h3>
          <p>Untuk memperoleh persamaan bayangan, tulis x dan y lama sebagai fungsi koordinat baru. Substitusikan keduanya pada <InlineMath math="y=f(x)" />.</p>
          <Formula
            math={String.raw`\begin{aligned}
              -x'\sin\theta+y'\cos\theta&=f(x'\cos\theta+y'\sin\theta)\\[4pt]
              90^\circ &: \quad -x'=f(y')\\
              180^\circ &: \quad y'=-f(-x')\\
              270^\circ &: \quad x'=f(-y')\\
              360^\circ &: \quad y'=f(x')
            \end{aligned}`}
            explanation={[
              ["(x',y')", "koordinat titik bayangan"],
              [String.raw`\theta`, "sudut rotasi (derajat)"],
              ["f", "fungsi asal sebelum diputar"],
              [String.raw`-x'\sin\theta+y'\cos\theta`, "koordinat vertikal sebelum diputar"],
              [String.raw`x'\cos\theta+y'\sin\theta`, "koordinat horizontal sebelum diputar"],
            ]}
          />
          <p>Rotasi dapat membuat grafik gagal uji garis vertikal. Contohnya, parabola yang diputar 90° dapat memiliki dua nilai y untuk satu nilai x. <LessonSource href="https://ocw.mit.edu/courses/10-34-numerical-methods-applied-to-chemical-engineering-fall-2015/7a64b24dfac5335b0c77e0d54cd06cd5_MIT10_34F15_Lec02.pdf">Rotasi bidang, MIT OpenCourseWare</LessonSource></p>
          <LessonFigure
            src={rotation}
            alt="Sebuah bangun dan bayangannya setelah diputar terhadap titik pusat."
            width={580}
            height={480}
            caption="Titik-titik pada bangun mengikuti putaran dengan pusat dan sudut yang sama."
            credit="Pajs, Wikimedia Commons (domain publik)"
            source="https://commons.wikimedia.org/wiki/File:Geom_shodnost_rotace.svg"
          />
          <WorkedExample title="Contoh 5: rotasi 90°" question="Putar garis y = 3x − 2 sebesar 90° berlawanan arah jarum jam terhadap O(0,0).">
            <p>Setelah rotasi, <InlineMath math="x'=-y" /> dan <InlineMath math="y'=x" />. Masukkan <InlineMath math="y=-x'" /> serta <InlineMath math="x=y'" /> ke persamaan asal.</p>
            <Formula
              math={String.raw`-x'=3y'-2 \quad\Longrightarrow\quad y'=-\frac{x'}{3}+\frac23`}
              explanation={[
                ["x'", "koordinat horizontal setelah rotasi 90°"],
                ["y'", "koordinat vertikal setelah rotasi 90°"],
                [String.raw`-1/3`, "gradien garis bayangan"],
                [String.raw`2/3`, "titik potong garis bayangan pada sumbu vertikal ketika x′ = 0"],
              ]}
            />
            <p>Gradien berubah dari 3 menjadi −1/3. Titik asal (0, −2) berpindah ke (2, 0), sesuai persamaan bayangan.</p>
          </WorkedExample>
          <TransformationDemo fixedMode="rotation" />
        </>
      ),
    },
    {
      id: "dilatasi",
      title: "Dilatasi (Pelebaran/penyempitan)",
      body: (
        <>
          <p>Dilatasi mengubah jarak titik ke sumbu menurut faktor skala positif. Dilatasi vertikal mengubah tinggi grafik, sedangkan dilatasi horizontal mengubah jarak mendatar.</p>
          <h3>Dilatasi titik</h3>
          <Formula
            math={String.raw`\begin{aligned}
              \text{Vertikal: }&(x,y)\mapsto(x,ky)\\
              \text{Horizontal: }&(x,y)\mapsto(kx,y)
            \end{aligned}`}
            explanation={[
              ["(x,y)", "koordinat titik pada grafik asal"],
              ["(x,ky)", "koordinat bayangan setelah skala vertikal diterapkan pada y"],
              ["(kx,y)", "koordinat bayangan setelah skala horizontal diterapkan pada x"],
              ["k", "faktor skala geometris yang lebih besar dari nol"],
            ]}
          />
          <h3>Dilatasi pada fungsi <InlineMath math="f(x)" /></h3>
          <Formula
            math={String.raw`\begin{aligned}
              \text{Skala vertikal }k &: \quad g(x)=k f(x)\\
              \text{Skala horizontal }k &: \quad g(x)=f(x/k)\\
              \text{Pengali input }k &: \quad g(x)=f(kx),\quad \text{skala horizontal }1/k
            \end{aligned}`}
            explanation={[
              ["f", "fungsi asal"],
              ["g", "fungsi bayangan"],
              ["x", "koordinat horizontal pada bayangan"],
              ["k", "faktor positif. Pada dua baris awal, k adalah skala geometris. Pada baris terakhir, k mengalikan input."],
              ["1/k", "faktor skala geometris horizontal jika input dikalikan k"],
            ]}
          />
          <p>Untuk faktor geometris <InlineMath math="k>1" />, titik menjauh dari sumbu pada arah skala yang dipilih. Pengali input 2 membuat grafik menyusut menjadi setengah lebar.</p>
          <WorkedExample title="Contoh 6: dilatasi vertikal" question="Dilatasi grafik y = x² − 2 secara vertikal dengan faktor 3.">
            <p>Kalikan seluruh output dengan 3, termasuk suku konstanta.</p>
            <Formula
              math="g(x)=3f(x)=3(x^2-2)=3x^2-6"
              explanation={[
                ["x", "koordinat horizontal yang tetap"],
                ["f(x)", "tinggi titik asal"],
                ["g(x)", "tinggi titik setelah dilatasi"],
                ["3", "faktor skala vertikal"],
              ]}
            />
            <p>Titik (0, −2) berpindah ke (0, −6). Koordinat x tidak ikut dikalikan.</p>
          </WorkedExample>
          <WorkedExample title="Contoh 7: dilatasi horizontal" question="Pada f(x) = 4x + 1, ganti input dengan 2x. Tentukan fungsi bayangan dan skala geometrisnya.">
            <p>Substitusikan 2x sebagai input, sehingga koefisien x berubah sementara nilai di x = 0 tetap 1.</p>
            <Formula
              math="g(x)=f(2x)=4(2x)+1=8x+1"
              explanation={[
                ["x", "koordinat horizontal pada bayangan"],
                ["2x", "input pada fungsi asal, sehingga lebar bayangan menjadi setengah dari lebar awal"],
                ["f", "fungsi asal"],
                ["g", "fungsi bayangan"],
              ]}
            />
            <p>Skala horizontalnya 1/2. Titik (2, 9) pada grafik asal berpindah ke (1, 9).</p>
          </WorkedExample>
          <TransformationDemo fixedMode="scale" />
        </>
      ),
    },
    {
      id: "penerapan-dalam-kehidupan-sehari-hari",
      title: "Penerapan dalam kehidupan sehari-hari",
      body: (
        <>
          <p>Dalam aplikasi desain, translasi mengatur posisi logo, refleksi membuat pasangan elemen simetris, rotasi menyesuaikan orientasi ikon, dan dilatasi menyesuaikan ukurannya. Jika ingin memperbesar logo tanpa mengubah proporsinya, gunakan faktor yang sama pada arah horizontal dan vertikal. Perhatikan juga pusat rotasi karena memutar terhadap pusat kanvas dan terhadap pusat ikon menghasilkan posisi yang berbeda.</p>
          <TransformationDemo />
        </>
      ),
    },
  ],
};
