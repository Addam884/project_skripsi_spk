import { SAW_RANKING_PREVIEW } from "@/data/spkData";

export default function SawPreview() {
  return (
    <section id="simulasi" className="border-t border-border-hairline py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Penjelasan Kiri (4 kolom) */}
        <div className="lg:col-span-4">
          <span className="inline-block rounded border border-accent/30 bg-accent/5 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-accent uppercase">
            OUTPUT KEPUTUSAN
          </span>
          <h2 className="mt-3 font-serif text-2xl font-bold text-ink-primary sm:text-3xl">
            Pratinjau Peringkat SAW
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
            Setiap alternatif dihitung nilai preferensinya melalui penjumlahan
            terbobot dari matriks ternormalisasi. Angka tertinggi menunjukkan
            rekomendasi paling optimal.
          </p>
        </div>

        {/* Kartu Tabel Peringkat Kanan (8 kolom) */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-md border border-border-hairline bg-bg-surface">
            {/* Header Kartu */}
            <div className="flex items-center justify-between border-b border-border-hairline px-6 py-3.5 text-[10px] font-semibold tracking-widest text-ink-secondary uppercase">
              <span>ALTERNATIF SPESIALISASI</span>
              <span>NILAI PREFERENSI (Vᵢ)</span>
            </div>

            {/* Daftar Baris Peringkat */}
            <div className="divide-y divide-border-hairline">
              {SAW_RANKING_PREVIEW.map((item) => {
                const barWidth = `${Math.round(item.score * 100)}%`;

                return (
                  <div
                    key={item.rank}
                    className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center"
                  >
                    {/* Kiri: Rank, Judul & Subjudul */}
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 font-mono text-xs text-ink-secondary">
                        {item.rank}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-ink-primary">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Kanan: Mini Bar & Kotak Skor */}
                    <div className="flex items-center justify-end gap-4 pl-7 sm:pl-0">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className={`h-full rounded-full ${
                            item.isTop ? "bg-accent" : "bg-gray-800"
                          }`}
                          style={{ width: barWidth }}
                        />
                      </div>
                      <span
                        className={`min-w-[3.5rem] rounded border px-2 py-1 text-center font-mono text-xs tabular-nums ${
                          item.isTop
                            ? "border-accent/40 bg-accent/5 font-bold text-accent"
                            : "border-border-hairline bg-bg-page font-medium text-ink-secondary"
                        }`}
                      >
                        {item.score.toFixed(3)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}