import Link from "next/link";

const NAV_ITEMS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Jalur Karier", href: "#jalur-karier" },
  { label: "Kriteria", href: "#kriteria" },
  { label: "Alur Kerja", href: "#alur-kerja" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-8 lg:px-12">
        {/* Kiri: Identitas Sistem */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-heading text-base font-bold tracking-tight text-ink"
          >
            SPK<span className="text-accent">.</span>SAW
          </Link>
          <span className="hidden h-4 w-px bg-slate-300 sm:inline-block" />
          <span className="hidden text-xs font-medium text-muted sm:inline-block">
            Pemilihan Spesialisasi Karier IT
          </span>
        </div>

        {/* Tengah: Menu Navigasi */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Kanan: Tombol Aksi */}
        <div>
          <Link
            href="/mulai"
            className="inline-flex items-center justify-center rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent"
          >
            Mulai Tes
          </Link>
        </div>
      </div>
    </header>
  );
}