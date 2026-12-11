import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/resume";
import { techByName } from "@/lib/tech";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import TechLogo from "@/components/ui/TechLogo";
import Window from "@/components/ui/Window";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.title ?? "Project", description: p?.description };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHeader label={`Project ${String(index + 1).padStart(2, "0")}`} title={p.title} intro={p.description} />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap gap-3">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noreferrer" className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink/85">Source on GitHub ↗</a>
          ) : (
            <span className="rounded-md border border-dashed border-line-strong px-4 py-2 text-sm text-muted">Repository link: to be added</span>
          )}
          {p.live ? (
            <a href={p.live} target="_blank" rel="noreferrer" className="rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium hover:border-ink">Live demo ↗</a>
          ) : (
            <span className="rounded-md border border-dashed border-line-strong px-4 py-2 text-sm text-muted">Live demo: to be added</span>
          )}
        </div>

        <Reveal className="mt-10">
          <Window title={`${p.slug}.png`}>
            <div className="grid-bg grid aspect-[16/8] place-items-center bg-subtle">
              <p className="font-mono text-xs text-muted">Screenshot placeholder · public/projects/{p.slug}.png</p>
            </div>
          </Window>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_280px]">
          <div className="divide-y divide-line border-y border-line">
            {p.points.map((pt, i) => (
              <Reveal key={pt.label} delay={i * 0.04}>
                <div className="grid gap-2 py-6 sm:grid-cols-[200px_1fr]">
                  <h2 className="font-medium">{pt.label}</h2>
                  <p className="leading-relaxed text-body">{pt.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Built with</p>
            <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface">
              {p.stack.map((n) => {
                const t = techByName(n);
                return (
                  <li key={n} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                    <span className="text-muted">{t ? <TechLogo t={t} size={16} /> : <span className="block h-4 w-4 rounded-sm border border-line-strong" />}</span>
                    {n}
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <Link href={`/projects/${next.slug}`} className="group mt-20 flex items-center justify-between rounded-xl border border-line bg-surface p-7 transition hover:border-ink">
          <div>
            <p className="font-mono text-xs text-muted">Next project</p>
            <p className="mt-1 text-xl font-semibold tracking-tight">{next.title}</p>
          </div>
          <span className="text-muted transition group-hover:translate-x-1 group-hover:text-ink">→</span>
        </Link>
      </section>
    </>
  );
}
