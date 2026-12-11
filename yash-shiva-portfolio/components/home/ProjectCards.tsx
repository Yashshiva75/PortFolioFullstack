"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/resume";
import { ArrowUpRight } from "@/components/ui/Icons";
import Tag from "@/components/ui/Tag";

export default function ProjectCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((p, i) => (
        <motion.div key={p.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
          <Link href={`/projects/${p.slug}`} className="group flex h-full flex-col rounded-xl border border-line bg-surface p-7 transition hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.15)]">
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs text-muted">Project {String(i + 1).padStart(2, "0")}</span>
              <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{p.description}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
              {p.stack.map((s) => <Tag key={s}>{s}</Tag>)}
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
