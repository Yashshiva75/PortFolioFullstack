"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/resume";
import { techByName } from "@/lib/tech";
import TechLogo from "@/components/ui/TechLogo";

export default function ExperienceDetail() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });

  return (
    <div ref={ref} className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="absolute bottom-20 left-6 top-20 hidden w-px bg-line lg:block" />
      <motion.div className="absolute bottom-20 left-6 top-20 hidden w-px origin-top bg-ink lg:block" style={{ scaleY: scrollYProgress }} />

      <div className="space-y-24">
        {experience.map((job) => (
          <section key={job.company} className="grid gap-10 lg:grid-cols-[300px_1fr] lg:pl-12">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs text-muted">{job.period}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{job.company}</h2>
              <p className="mt-1 text-body">{job.role}</p>
              <p className="text-sm text-muted">{job.location}</p>
              {job.current && <span className="mt-3 inline-block rounded-full border border-ok/30 bg-ok-soft px-2 py-0.5 font-mono text-[10px] text-ok">current role</span>}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {job.stack.map((n) => {
                  const t = techByName(n);
                  return (
                    <span key={n} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-body">
                      {t && <TechLogo t={t} size={12} />}
                      {n}
                    </span>
                  );
                })}
              </div>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {job.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: (i % 4) * 0.04 }}
                  className="grid grid-cols-[36px_1fr] py-4"
                >
                  <span className="pt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="leading-relaxed text-body">{h}</span>
                </motion.li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
