"use client";

import { motion } from "framer-motion";

export default function PageHeader({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg fade-mask absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 sm:pb-20 sm:pt-40">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs uppercase tracking-wider text-muted"
        >
          {label}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.05]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-2xl text-lg text-body"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}
