import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Cta from "@/components/home/Cta";
import { achievements, education, profile } from "@/data/resume";

export const metadata: Metadata = { title: "About" };

const principles = [
  { k: "Ownership", v: "I take features end to end, from database design and migrations to the final UI state." },
  { k: "Integration", v: "Comfortable inside other people's systems: insurer APIs, QuickBooks, PayU, Fibe, OAuth 2.0 and webhooks." },
  { k: "Performance", v: "Caching, query tuning, pagination, code splitting and memoisation are defaults, not afterthoughts." },
  { k: "Tooling", v: "AI-assisted development with Cursor, Claude and ChatGPT to move faster without lowering the bar." },
];

const timeline = [
  { date: "Dec 2019", text: "Began B.Tech in Computer Science" },
  { date: "May 2023", text: "Graduated, CGPA 7.70 / 10" },
  { date: "Feb 2024", text: "Full-Stack Developer Intern, Syndell Technologies" },
  { date: "Dec 2024", text: "Full-Stack Developer, Meru Technosoft" },
  { date: "Dec 2025", text: "Full-Stack Developer, Prime WealthCare Solutions" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About" title="Engineer first. Full stack by practice." intro={profile.tagline} />

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-20 lg:grid-cols-[320px_1fr]">
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt={profile.name} className="aspect-[4/5] w-full object-cover grayscale transition hover:grayscale-0" />
            ) : (
              <div className="grid-bg grid aspect-[4/5] w-full place-items-center bg-subtle">
                <div className="text-center">
                  <p className="text-6xl font-semibold tracking-tight text-line-strong">{profile.initials}</p>
                  <p className="mt-2 font-mono text-[11px] text-muted">photo placeholder</p>
                </div>
              </div>
            )}
            <dl className="divide-y divide-line border-t border-line text-sm">
              {[["Role", profile.role], ["Based in", profile.location], ["Experience", "2+ years"], ["Email", profile.email]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="truncate text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{profile.summary}</p>
          </Reveal>

          <div className="mt-16">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Principles</p>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {principles.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.05}>
                  <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
                    <dt className="font-medium">{p.k}</dt>
                    <dd className="text-body">{p.v}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>

          <div className="mt-16">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Timeline</p>
            <ol className="relative mt-6 border-l border-line pl-6">
              {timeline.map((t, i) => (
                <Reveal key={t.date} delay={i * 0.05}>
                  <li className="relative pb-7 last:pb-0">
                    <span className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg ${i === timeline.length - 1 ? "bg-accent" : "bg-line-strong"}`} />
                    <p className="font-mono text-xs text-muted">{t.date}</p>
                    <p className="mt-1 font-medium">{t.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">Education</p>
                <p className="mt-4 font-semibold">{education.degree}</p>
                <p className="text-sm text-body">{education.school}, {education.location}</p>
                <p className="mt-4 font-mono text-xs text-muted">{education.period} · {education.grade}</p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="h-full rounded-xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">Achievement</p>
                <p className="mt-4 text-3xl font-semibold tracking-tight">250+</p>
                {achievements.map((a) => <p key={a} className="mt-1 text-sm text-body">{a}</p>)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
