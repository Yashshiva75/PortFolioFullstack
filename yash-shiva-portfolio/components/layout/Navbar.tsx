"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/resume";
import { navLinks } from "@/lib/nav";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 8));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-ink text-xs font-semibold text-white">{profile.initials}</span>
          <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href} className="relative">
                <Link
                  href={l.href}
                  className={`relative z-10 block px-3 py-2 text-sm transition-colors ${active ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {l.label}
                </Link>
                {active && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-[13px] h-px bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />
                )}
              </li>
            );
          })}
        </ul>

        <a
          href={profile.resumeUrl}
          download
          className="hidden rounded-md border border-line-strong bg-surface px-3.5 py-1.5 text-sm font-medium transition hover:border-ink md:inline-block"
        >
          Résumé
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
          className="grid h-9 w-9 place-items-center rounded-md border border-line md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8}>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line px-6 md:hidden"
          >
            {[...navLinks, { href: profile.resumeUrl, label: "Résumé (PDF)" }].map((l) => (
              <li key={l.href} className="border-b border-line last:border-0">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3.5 text-sm">
                  {l.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
