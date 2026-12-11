"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePlayer } from "./usePlayer";

const stages = [
  { key: "plan", title: "Plan", text: "Break business workflows (quotations, policies, payments, accounting sync) into clear requirements, user roles and edge cases." },
  { key: "design", title: "Design", text: "Model the data and contracts first: PostgreSQL schemas, REST or gRPC interfaces, and role-based access across departments and branches." },
  { key: "build", title: "Build", text: "TypeScript end to end. Reusable components with shadcn/ui or MUI, server state with TanStack Query, typed validation with Zod on the client and Joi on the server." },
  { key: "integrate", title: "Integrate", text: "Wire in third-party systems safely: OAuth 2.0 token handling, payment callbacks, XML-to-JSON transformation and data sync with consistent records." },
  { key: "harden", title: "Harden", text: "Error boundaries, robust loading and error states, OTP expiry, protected routes and secure API access." },
  { key: "ship", title: "Ship", text: "Containerised with Docker, deployed on AWS, with cron-based background jobs for recurring work." },
  { key: "optimise", title: "Optimise", text: "Measure, then improve: Redis caching, indexed queries, pagination, lazy loading, code splitting and memoisation." },
];

export default function Pipeline() {
  const { ref, step, replay, done } = usePlayer(stages.length, 700);
  const [open, setOpen] = useState(0);

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <span className={`h-2 w-2 rounded-full ${done ? "bg-ok" : "bg-warn animate-pulse"}`} />
          <span className="font-mono text-xs text-body">workflow · delivery</span>
          <span className="hidden font-mono text-xs text-muted sm:inline">{done ? "completed" : "in progress"}</span>
        </div>
        <button onClick={replay} disabled={!done} className="font-mono text-xs text-muted hover:text-ink disabled:opacity-40">↻ re-run</button>
      </div>

      <div className="overflow-x-auto">
        <ol className="flex min-w-[760px] items-center px-5 py-7">
          {stages.map((s, i) => {
            const state = i < step || done ? "done" : i === step ? "run" : "wait";
            return (
              <li key={s.key} className="flex flex-1 items-center last:flex-none">
                <button
                  onClick={() => setOpen(i)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                    open === i ? "border-ink bg-subtle" : "border-line hover:border-line-strong"
                  }`}
                >
                  <span className="grid h-4 w-4 place-items-center">
                    {state === "done" ? (
                      <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} viewBox="0 0 16 16" className="h-4 w-4">
                        <circle cx="8" cy="8" r="8" fill="#15803D" />
                        <path d="M4.5 8.2 7 10.5l4.5-5" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    ) : state === "run" ? (
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-warn border-t-transparent" />
                    ) : (
                      <span className="h-3.5 w-3.5 rounded-full border-2 border-line-strong" />
                    )}
                  </span>
                  <span className="font-medium">{s.title}</span>
                </button>
                {i < stages.length - 1 && (
                  <div className="relative mx-2 h-px flex-1 bg-line">
                    <motion.div
                      className="absolute inset-0 origin-left bg-ok"
                      initial={false}
                      animate={{ scaleX: i < step || done ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="border-t border-line bg-subtle/50 px-5 py-5">
        <AnimatePresence mode="wait">
          <motion.div key={open} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="flex gap-4">
            <span className="font-mono text-xs text-muted">{String(open + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-sm font-semibold">{stages[open].title}</p>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-body">{stages[open].text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
