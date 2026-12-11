export default function QuoteSection() {
  return (
    <section className="border-t border-line bg-surface py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-8 lg:grid-cols-12 lg:px-12">
        {/* Eyebrow Kiri */}
        <div className="lg:col-span-3">
          <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
            PRINSIP KEPUTUSAN
          </p>
        </div>

        {/* Kutipan & Penjelasan Kanan */}
        <div className="lg:col-span-9">
          <blockquote className="font-heading text-2xl leading-snug font-bold text-ink sm:text-3xl lg:text-4xl">
            “Setiap pengembang memiliki kecenderungan kognitif yang berbeda.
            Menemukan peran yang tepat dimulai dari memetakan potensi secara
            objektif.”
          </blockquote>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Sistem ini mengkuantifikasi kecocokan menggunakan metode{" "}
            <strong className="font-semibold text-ink">
              Simple Additive Weighting (SAW)
            </strong>{" "}
            dengan menormalisasi matriks penilaian tiap kriteria terhadap bobot
            prioritas untuk menghasilkan peringkat yang transparan.
          </p>
        </div>
      </div>
    </section>
  );
}