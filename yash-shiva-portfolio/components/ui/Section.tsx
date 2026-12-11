import Reveal from "./Reveal";

export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  index?: string;
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-20 sm:py-28 ${className}`}>
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
          {index && <span className="text-ink">{index}</span>}
          <span className="h-px w-8 bg-line-strong" />
          <span>{label}</span>
        </div>
        <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-body">{intro}</p>}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}
