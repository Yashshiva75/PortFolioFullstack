"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { categories, tech, type Category, type Tech } from "@/lib/tech";
import TechLogo from "@/components/ui/TechLogo";

const core = ["Data Structures & Algorithms", "Problem Solving", "Full-Stack Development"];

export default function StackExplorer() {
  const [cat, setCat] = useState<Category | "All">("All");
  const [sel, setSel] = useState<Tech>(tech[0]);
  const list = cat === "All" ? tech : tech.filter((t) => t.category === cat);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-wrap gap-1 border-b border-line">
        {(["All", ...categories] as const).map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`relative px-4 py-2.5 text-sm transition-colors ${cat === c ? "text-ink" : "text-muted hover:text-ink"}`}>
            {c}
            <span className="ml-1.5 font-mono text-[10px] text-muted">{c === "All" ? tech.length : tech.filter((t) => t.category === c).length}</span>
            {cat === c && <motion.span layoutId="stack-tab" className="absolute inset-x-0 -bottom-px h-px bg-ink" />}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((t) => (
              <motion.li
                layout
                key={t.name}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  onClick={() => setSel(t)}
                  onMouseEnter={() => setSel(t)}
                  className={`group flex w-full items-center gap-3 rounded-lg border bg-surface px-3.5 py-3 text-left text-sm transition-colors ${
                    sel.name === t.name ? "border-ink" : "border-line hover:border-line-strong"
                  }`}
                >
                  <span className={sel.name === t.name ? "" : "text-muted"}>
                    <TechLogo t={t} size={18} color={sel.name === t.name} />
                  </span>
                  <span className="truncate font-medium">{t.name}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-xl border border-line bg-surface">
            <div className="border-b border-line px-5 py-3 font-mono text-xs text-muted">details</div>
            <AnimatePresence mode="wait">
              <motion.div key={sel.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="p-5">
                <TechLogo t={sel} size={32} color />
                <p className="mt-4 text-lg font-semibold tracking-tight">{sel.name}</p>
                <p className="font-mono text-xs text-muted">{sel.category}</p>
                <p className="mt-4 text-sm leading-relaxed text-body">{sel.used}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs text-muted">core</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {core.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="mt-4 text-xs text-muted">250+ DSA problems solved on LeetCode and GeeksforGeeks.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
