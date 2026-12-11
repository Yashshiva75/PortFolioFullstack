"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siGithub, siLeetcode } from "simple-icons";
import { education, profile } from "@/data/resume";
import Architecture from "@/components/viz/Architecture";
import { ArrowRight, LinkedInIcon } from "@/components/ui/Icons";

const fade = (d: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg fade-mask absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <motion.div {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-body">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            Available for new roles · {education.degree} · {profile.location}
          </motion.div>
          <motion.h1 {...fade(0.08)} className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">
            {profile.name}
          </motion.h1>
          <motion.p {...fade(0.14)} className="mt-2 text-2xl font-medium tracking-tight text-muted sm:text-3xl">
            {profile.role} · 2.5 years of experience
          </motion.p>
          <motion.p {...fade(0.2)} className="mt-6 max-w-lg text-lg leading-relaxed text-body">
            I design and build production-grade systems for insurance and enterprise accounting: from database schema and APIs to payments, integrations and the interface on top.
          </motion.p>
          <motion.div {...fade(0.28)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/experience" className="group inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ink/85">
              View experience
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/contact" className="rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium transition hover:border-ink">
              Get in touch
            </Link>
          </motion.div>
          <motion.div {...fade(0.34)} className="mt-10 flex items-center gap-5 text-muted">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d={siGithub.path} /></svg>
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-ink"><LinkedInIcon /></a>
            <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="transition hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d={siLeetcode.path} /></svg>
            </a>
            <span className="h-4 w-px bg-line-strong" />
            <a href={`mailto:${profile.email}`} className="link-underline text-sm">{profile.email}</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <Architecture />
          <p className="mt-3 text-center font-mono text-[11px] text-muted">Hover a component to see how I build it</p>
        </motion.div>
      </div>
    </section>
  );
}
