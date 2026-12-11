import { stats } from "@/data/resume";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

export default function Metrics() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className={`border-line px-6 py-10 ${i % 2 ? "" : "border-r"} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""} ${i === 2 ? "lg:border-r" : ""}`}>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl"><CountUp value={s.value} /></p>
            <p className="mt-2 text-sm text-body">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
