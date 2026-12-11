import { SYSTEM_STEPS } from "@/data/spkData";

export default function HowItWorks() {
  return (
    <section
      id="alur-kerja"
      className="border-t border-line bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
        {/* Header Section */}
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
            ALUR METODOLOGI
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
            Cara Kerja Sistem
          </h2>
        </div>

        {/* Grid 4 Langkah */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SYSTEM_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-slate-300"
            >
              <span className="font-mono text-2xl font-bold text-accent">
                {step.number}
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}