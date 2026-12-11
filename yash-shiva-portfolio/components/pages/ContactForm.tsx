"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { siGithub, siLeetcode } from "simple-icons";
import { profile } from "@/data/resume";
import { LinkedInIcon } from "@/components/ui/Icons";
import Window from "@/components/ui/Window";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Hello from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    // Opens the visitor's mail client. Replace with an API route / Formspree / Resend for server delivery.
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field = "mt-1.5 w-full rounded-md border border-line-strong bg-surface px-3 py-2.5 text-sm outline-none transition focus:border-ink focus:ring-4 focus:ring-ink/5";

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.2fr_1fr]">
      <form onSubmit={send} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">Name<input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" /></label>
          <label className="block text-sm font-medium">Email<input required type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" /></label>
        </div>
        <label className="block text-sm font-medium">Subject<input className={field} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Full-stack role at …" /></label>
        <label className="block text-sm font-medium">Message<textarea required rows={6} className={`${field} resize-none`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="A few lines about the role or project" /></label>
        <div className="flex items-center gap-4">
          <button type="submit" className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ink/85">Send message</button>
          <AnimatePresence>
            {sent && (
              <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="font-mono text-xs text-ok">
                ✓ opening your mail client
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </form>

      <div className="space-y-6">
        <Window title="POST /api/contact" right={<span className="font-mono text-[10px] text-muted">preview</span>}>
          <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-6 text-body">
{`{
  "name": `}<span className="text-ok">&quot;{form.name || "…"}&quot;</span>{`,
  "email": `}<span className="text-ok">&quot;{form.email || "…"}&quot;</span>{`,
  "subject": `}<span className="text-ok">&quot;{form.subject || "…"}&quot;</span>{`,
  "message": `}<span className="text-ok">&quot;{form.message ? (form.message.length > 40 ? form.message.slice(0, 40) + "…" : form.message) : "…"}&quot;</span>{`
}`}
          </pre>
        </Window>

        <div className="divide-y divide-line rounded-xl border border-line bg-surface">
          <button onClick={copy} className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-subtle">
            <div>
              <p className="text-xs text-muted">Email</p>
              <p className="text-sm font-medium">{profile.email}</p>
            </div>
            <span className="font-mono text-[11px] text-muted">{copied ? "copied ✓" : "copy"}</span>
          </button>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center justify-between px-5 py-4 transition hover:bg-subtle">
            <div>
              <p className="text-xs text-muted">Phone</p>
              <p className="text-sm font-medium">{profile.phone}</p>
            </div>
            <span className="font-mono text-[11px] text-muted">call</span>
          </a>
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-xs text-muted">Location</p>
              <p className="text-sm font-medium">{profile.location}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "GitHub", href: profile.socials.github, icon: <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d={siGithub.path} /></svg> },
            { label: "LinkedIn", href: profile.socials.linkedin, icon: <LinkedInIcon /> },
            { label: "LeetCode", href: profile.socials.leetcode, icon: <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d={siLeetcode.path} /></svg> },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-line bg-surface py-3 text-sm text-body transition hover:border-ink hover:text-ink">
              {s.icon}
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
