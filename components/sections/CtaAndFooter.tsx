import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaAndFooter() {
  return (
    <>
      {/* CTA Banner */}
      <section className="border-t border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-200 bg-canvas p-8 sm:flex-row sm:items-center lg:p-12">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
                MULAI EVALUASI
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                Siap Mengetahui Rekomendasi Kariermu?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Lengkapi kuesioner penilaian sekarang untuk memperoleh hasil
                perankingan SAW yang objektif dan terukur.
              </p>
            </div>

            <Link
              href="/mulai"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <span>Mulai Penilaian</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-canvas py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-8 text-xs text-muted sm:flex-row lg:px-12">
          <div className="flex items-center gap-3">
            <span className="font-heading text-sm font-bold text-ink">
              SPK<span className="text-accent">.</span>SAW
            </span>
            <span>&copy; 2026 Sistem Pendukung Keputusan Karier IT</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="#beranda" className="hover:text-ink">
              Beranda
            </Link>
            <Link href="#jalur-karier" className="hover:text-ink">
              Jalur Karier
            </Link>
            <Link href="#kriteria" className="hover:text-ink">
              Kriteria
            </Link>
            <Link href="/mulai" className="hover:text-ink">
              Mulai Tes
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}