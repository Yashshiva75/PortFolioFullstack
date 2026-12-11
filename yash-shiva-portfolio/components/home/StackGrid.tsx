"use client";

import { motion } from "framer-motion";
import { tech } from "@/lib/tech";
import TechLogo from "@/components/ui/TechLogo";

export default function StackGrid({ limit }: { limit?: number }) {
  const list = limit ? tech.slice(0, limit) : tech;
  return (
    <div className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
      {list.map((t, i) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: (i % 6) * 0.04 }}
          className="group relative flex flex-col items-start gap-4 border-b border-r border-line bg-surface p-5 transition-colors hover:bg-subtle"
        >
          <span className="text-muted transition-colors group-hover:hidden"><TechLogo t={t} size={22} /></span>
          <span className="hidden group-hover:block"><TechLogo t={t} size={22} color /></span>
          <div>
            <p className="text-sm font-medium">{t.name}</p>
            <p className="mt-0.5 text-xs text-muted">{t.category}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
