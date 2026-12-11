import Link from "next/link";
import { profile } from "@/data/resume";
import Reveal from "@/components/ui/Reveal";

export default function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl bg-ink px-8 py-14 text-white sm:px-14 sm:py-20">
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-white/50">Next step</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Building something that needs to be reliable? Let&apos;s talk.</h2>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/contact" className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white/90">Contact</Link>
              <a href={profile.resumeUrl} download className="rounded-md border border-white/25 px-5 py-2.5 text-sm font-medium transition hover:border-white">Download résumé</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
