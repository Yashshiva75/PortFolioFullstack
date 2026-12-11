import Link from "next/link";
import { profile } from "@/data/resume";
import { navLinks } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.role} · {profile.location}</p>
          <p className="mt-6 max-w-sm text-sm text-muted">Available for full-time roles and select freelance work.</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Pages</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="link-underline">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="link-underline" href={`mailto:${profile.email}`}>Email</a></li>
            <li><a className="link-underline" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="link-underline" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="link-underline" href={profile.socials.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-6 font-mono text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js, TypeScript & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
