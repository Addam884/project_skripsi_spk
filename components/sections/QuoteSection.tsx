export default function QuoteSection() {
  return (
    <section className="border-t border-line bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Kolom Kiri: Eyebrow & Kartu Model Matematis SAW (4 kolom) */}
        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
            PRINSIP KEPUTUSAN
          </p>

          {/* Kartu Formula Matematis Teknis */}
          <div className="mt-4 rounded-xl border border-line bg-canvas p-4 sm:mt-5 sm:p-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
                FORMULASI SAW
              </span>
              <span className="font-mono text-[11px] font-semibold text-accent">
                ATRIBUT BENEFIT
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-2 lg:grid-cols-1 lg:gap-3.5">
              {/* Rumus Preferensi */}
              <div className="rounded-lg border border-slate-200/80 bg-surface px-3.5 py-2.5">
                <p className="text-[11px] text-muted">Nilai Preferensi:</p>
                <p className="mt-1 text-sm font-bold text-ink">
                  Vᵢ = ∑ (wⱼ · rᵢⱼ)
                </p>
              </div>

              {/* Rumus Normalisasi */}
              <div className="rounded-lg border border-slate-200/80 bg-surface px-3.5 py-2.5">
                <p className="text-[11px] text-muted">Normalisasi Matriks:</p>
                <p className="mt-1 text-sm font-bold text-ink">
                  rᵢⱼ = xᵢⱼ / max(xᵢⱼ)
                </p>
              </div>
            </div>

            <p className="mt-3.5 text-[11px] leading-relaxed text-muted">
              <span className="font-mono font-semibold text-ink">wⱼ</span> = bobot
              kriteria ke-j,{" "}
              <span className="font-mono font-semibold text-ink">rᵢⱼ</span> =
              rating kinerja ternormalisasi.
            </p>
          </div>
        </div>

        {/* Kolom Kanan: Kutipan & Penjelasan Metodologi (8 kolom) */}
        <div className="lg:col-span-8 lg:pt-7">
          <blockquote className="font-heading text-xl leading-snug font-bold text-ink sm:text-3xl lg:text-4xl">
            “Setiap pengembang memiliki kecenderungan kognitif yang berbeda.
            Menemukan peran yang tepat dimulai dari memetakan potensi secara
            objektif.”
          </blockquote>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base">
            Sistem ini mengkuantifikasi kecocokan menggunakan metode{" "}
            <strong className="font-semibold text-ink">
              Simple Additive Weighting (SAW)
            </strong>{" "}
            dengan menormalisasi matriks penilaian tiap kriteria terhadap bobot
            prioritas untuk menghasilkan peringkat spesialisasi yang transparan
            dan terukur.
          </p>
        </div>
      </div>
    </section>
  );
}