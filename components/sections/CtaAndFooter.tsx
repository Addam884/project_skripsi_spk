import Link from "next/link";
import { ArrowRight, Clock, FileCheck2, BarChart3 } from "lucide-react";

export default function CtaAndFooter() {
  return (
    <>
      {/* CTA Section */}
      <section className="border-t border-line bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-ink p-8 text-white sm:p-12 lg:p-16">
            {/* Pola Grid Teknis Halus (Selaras dengan Hero) */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Kolom Kiri: Copywriting & Poin Kemudahan (7 kolom) */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-widest text-blue-400 uppercase">
                  SIAP MEMULAI EVALUASI?
                </p>
                <h2 className="mt-3 font-heading text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
                  Ukur Kecocokan Karier IT Kamu Sekarang.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Jawab rangkaian indikator penilaian minat, potensi teknis, dan{" "}
                  <span className="font-medium text-white">soft skill</span>{" "}
                  untuk memperoleh hasil perankingan{" "}
                  <strong className="font-semibold text-white">
                    Simple Additive Weighting (SAW)
                  </strong>{" "}
                  beserta rincian normalisasi matriksnya.
                </p>

                {/* 3 Indikator Praktis Pengurang Keraguan */}
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-800 pt-6 text-xs text-slate-300 sm:text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span>Estimasi ± 3 Menit</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-blue-400" />
                    <span>Skala Penilaian 1–5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-blue-400" />
                    <span>Transparansi Matriks SAW</span>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Kartu Aksi Langsung (5 kolom) */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <span className="font-mono text-xs font-semibold text-slate-400 uppercase">
                      SESI PENILAIAN
                    </span>
                    <span className="font-mono text-xs font-semibold text-blue-400">
                      GRATIS
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    Hasil perhitungan preferensi (<span className="font-mono text-white">Vᵢ</span>)
                    dan rekomendasi 5 jalur karier langsung ditampilkan begitu
                    seluruh kriteria selesai diisi.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href="/mulai"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover active:translate-y-[1px]"
                    >
                      <span>Mulai Penilaian Sekarang</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <a
                      href="#beranda"
                      className="inline-flex w-full items-center justify-center rounded-lg border border-slate-700 bg-transparent px-6 py-3 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      Coba Ulang Simulasi di Atas
                    </a>
                  </div>
                </div>
              </div>
            </div>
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
            <span className="text-slate-300">|</span>
            <span>&copy; 2026 Sistem Pendukung Keputusan Karier IT</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="#beranda" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <Link
              href="#jalur-karier"
              className="transition-colors hover:text-ink"
            >
              Jalur Karier
            </Link>
            <Link href="#kriteria" className="transition-colors hover:text-ink">
              Kriteria
            </Link>
            <Link
              href="#alur-kerja"
              className="transition-colors hover:text-ink"
            >
              Alur Kerja
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}