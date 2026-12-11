import { CRITERIA_DETAILS } from "@/data/spkData";

export default function CriteriaSection() {
  return (
    <section
      id="kriteria"
      className="border-t border-line bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
        {/* Header Section */}
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
            PARAMETER & BOBOT
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
            Kriteria Penilaian
          </h2>
        </div>

        {/* Grid 3 Kartu Tidak Simetris */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {CRITERIA_DETAILS.map((item) => (
            <div
              key={item.code}
              className={`flex flex-col justify-between rounded-xl border p-7 transition-colors ${
                item.isPrimary
                  ? "border-accent/40 bg-accent-soft/40 lg:col-span-6"
                  : "border-line bg-canvas/60 lg:col-span-3"
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span
                    className={`font-mono text-xs font-semibold tracking-wider uppercase ${
                      item.isPrimary ? "text-accent" : "text-muted"
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="font-mono text-base font-bold text-ink tabular-nums">
                    {item.weight}%
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-bold text-ink">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 border-t border-line pt-4">
                <p className="font-mono text-xs text-muted">{item.scaleNote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}