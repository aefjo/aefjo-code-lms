import React from 'react'

const About = () => {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-6 py-16">
      {/* Hero / Headline */}
      <section className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Saatnya Mulai Perjalanan Codingmu
        </h1>
        <p className="text-lg md:text-xl text-gray-200">
          Kami percaya bahwa setiap orang bisa belajar coding. Bukan soal siapa yang paling pintar, tapi siapa yang mau mulai dan terus mencoba.
        </p>
      </section>

      {/* Intro Paragraph */}
      <section className="mb-12 text-gray-200 space-y-4">
        <p>
          Platform ini dibuat untuk membantu siapa saja memahami pemrograman dengan cara yang sederhana, terstruktur, dan menyenangkan. Karena kami tahu, langkah pertama seringkali terasa paling sulit.
        </p>
        <p className="italic">Tapi tenang — kamu tidak sendirian.</p>
      </section>

      {/* Section 1 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">🌱 Semua Programmer Hebat Pernah Jadi Pemula</h2>
        <p className="text-gray-200 mb-2">
          Tidak ada yang langsung mahir dalam satu malam. Setiap developer profesional pernah mengalami bingung, error, dan gagal berkali-kali.
        </p>
        <p className="text-gray-200 mb-2">
          Belajar coding adalah perjalanan. Yang penting bukan seberapa cepat kamu sampai, tapi seberapa konsisten kamu melangkah.
        </p>
        <p className="text-gray-200">
          Mulailah dari dasar. Bangun pondasi yang kuat. Sisanya akan mengikuti.
        </p>
      </section>

      {/* Section 2 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">💡 Kamu Tidak Perlu Jadi Jenius</h2>
        <p className="text-gray-200 mb-2">
          Coding bukan tentang bakat bawaan. Ini adalah keterampilan yang bisa dipelajari siapa saja.
        </p>
        <p className="text-gray-200 mb-2">
          Jika kamu bisa membaca dan mau mencoba, kamu bisa belajar programming.
        </p>
        <p className="text-gray-200">
          Kesalahan bukan tanda kegagalan — itu bagian dari proses belajar.
        </p>
      </section>

      {/* Section 3 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">🎯 Tidak Perlu Menunggu Sempurna untuk Memulai</h2>
        <p className="text-gray-200 mb-2">
          Banyak orang menunda belajar karena merasa belum siap. Padahal, kesiapan datang setelah kamu mulai.
        </p>
        <p className="text-gray-200 mb-2">
          Cukup satu langkah kecil hari ini. Besok kamu akan lebih jauh dari posisi sekarang.
        </p>
      </section>

      {/* Section 4 */}
      <section className="mb-12 text-gray-200">
        <h2 className="text-2xl font-semibold mb-4">✨ Mari Mulai Perjalananmu</h2>
        <p className="mb-2">
          Belajar coding bisa membuka banyak peluang baru — karier, bisnis, kreativitas, bahkan kepercayaan diri.
        </p>
        <p className="mb-2">
          Kami hadir untuk membimbingmu dari nol, langkah demi langkah.
        </p>
        <p className="font-semibold">
          Sekarang pertanyaannya bukan “bisa atau tidak”, tapi “kapan kamu mau mulai?”
        </p>
      </section>
    </div>
  );
}

export default About