"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { experience } from "@/data/resume";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function ExperienceList() {
  return (
    <div className="border-t border-line">
      {experience.map((j, i) => (
        <motion.div
          key={j.company}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
        >
          <Link href="/experience" className="group grid gap-2 border-b border-line py-7 transition-colors hover:bg-surface sm:grid-cols-[180px_1fr_auto] sm:items-center sm:px-4">
            <span className="font-mono text-xs text-muted">{j.period}</span>
            <div>
              <p className="text-lg font-semibold tracking-tight">
                {j.company}
                {j.current && <span className="ml-3 rounded-full border border-ok/30 bg-ok-soft px-2 py-0.5 align-middle font-mono text-[10px] font-normal text-ok">current</span>}
              </p>
              <p className="text-sm text-muted">{j.role} · {j.location}</p>
            </div>
            <ArrowUpRight className="hidden h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:block" />
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
