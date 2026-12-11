"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "jalur-karier", label: "Jalur Karier", href: "#jalur-karier" },
  { id: "kriteria", label: "Kriteria", href: "#kriteria" },
  { id: "alur-kerja", label: "Alur Kerja", href: "#alur-kerja" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("beranda");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(item.id);
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px" }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Kiri: Identitas Sistem */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#beranda"
            onClick={() => {
              setActiveId("beranda");
              setMobileMenuOpen(false);
            }}
            className="font-heading text-base font-bold tracking-tight text-ink"
          >
            SPK<span className="text-accent">.</span>SAW
          </a>
          <span className="hidden h-4 w-px bg-slate-300 md:inline-block" />
          <span className="hidden text-xs font-medium text-muted md:inline-block">
            Pemilihan Spesialisasi Karier IT
          </span>
        </div>

        {/* Tengah: Menu Navigasi Desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors ${
                  isActive ? "font-semibold text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Kanan: Tombol Aksi & Hamburger Mobile */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/mulai"
            className="group inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent sm:px-4"
          >
            <span>Mulai</span>
            <span className="hidden sm:inline">Penilaian</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu navigasi"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-slate-400 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Navigasi Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line bg-surface shadow-lg md:hidden"
          >
            <nav className="flex flex-col space-y-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent-soft font-semibold text-accent"
                        : "text-muted hover:bg-canvas hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </a>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/mulai"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-xs font-semibold text-white"
                >
                  <span>Mulai Penilaian Sekarang</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}