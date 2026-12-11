"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type Node = { id: string; x: number; y: number; title: string; sub: string; detail: string };

const W = 150;
const H = 58;

const nodes: Node[] = [
  { id: "client", x: 10, y: 146, title: "Client", sub: "React · Next.js", detail: "Responsive UI in React and TypeScript with TanStack Query, Redux Toolkit, lazy loading and code splitting." },
  { id: "api", x: 200, y: 146, title: "API Gateway", sub: "Node.js · JWT · RBAC", detail: "REST APIs with JWT, Passport.js and role-based access across roles, departments and branches. Joi validation." },
  { id: "cache", x: 200, y: 282, title: "Cache", sub: "Redis", detail: "Redis caching in front of hot queries and message history to cut redundant work." },
  { id: "svc", x: 390, y: 10, title: "Services", sub: "gRPC · Prisma", detail: "Microservices talking over gRPC with Prisma ORM for structured data access." },
  { id: "db", x: 390, y: 146, title: "Database", sub: "PostgreSQL · Knex", detail: "PostgreSQL tuned with joins, indexing, pagination and transactions. Migrated from legacy MySQL." },
  { id: "ext", x: 390, y: 282, title: "Integrations", sub: "Insurers · QuickBooks", detail: "Insurer APIs (Bajaj Allianz, Generali Central, Niva Bupa, LIC), QuickBooks over OAuth 2.0, PayU and Fibe payments." },
];

const edges = [
  { id: "e1", d: `M ${10 + W} 175 L 200 175` },
  { id: "e2", d: `M ${200 + W} 165 C 370 165, 360 39, 390 39` },
  { id: "e3", d: `M ${200 + W} 175 L 390 175` },
  { id: "e4", d: `M ${200 + W} 185 C 370 185, 360 311, 390 311` },
  { id: "e5", d: `M 275 ${146 + H} L 275 282` },
];

export default function Architecture() {
  const [active, setActive] = useState<string>("api");
  const node = nodes.find((n) => n.id === active)!;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-xs text-muted">system-overview.svg</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-ok">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
          </span>
          live
        </span>
      </div>
      <div className="grid-bg p-3 sm:p-5">
        <svg viewBox="0 0 550 350" className="w-full">
          <defs>
            {edges.map((e) => (
              <path key={e.id} id={e.id} d={e.d} />
            ))}
          </defs>
          {edges.map((e) => (
            <use key={e.id} href={`#${e.id}`} fill="none" stroke="var(--color-line-strong)" strokeWidth={1.25} strokeDasharray="4 4" />
          ))}
          {edges.map((e, i) =>
            [0, 1].map((k) => (
              <circle key={`${e.id}-${k}`} r={2.6} fill="var(--color-accent)">
                <animateMotion dur={`${2.2 + (i % 3) * 0.35}s`} repeatCount="indefinite" begin={`${i * 0.3 + k * 1.1}s`} keyPoints={i === 4 ? "0;1;0" : "0;1"} keyTimes={i === 4 ? "0;0.5;1" : "0;1"} calcMode="linear">
                  <mpath href={`#${e.id}`} />
                </animateMotion>
              </circle>
            ))
          )}
          {nodes.map((n) => {
            const on = n.id === active;
            return (
              <g key={n.id} onMouseEnter={() => setActive(n.id)} onClick={() => setActive(n.id)} style={{ cursor: "pointer" }}>
                <rect x={n.x} y={n.y} width={W} height={H} rx={8} fill="var(--color-surface)" stroke={on ? "var(--color-ink)" : "var(--color-line-strong)"} strokeWidth={on ? 1.5 : 1} style={{ transition: "stroke .2s" }} />
                <rect x={n.x} y={n.y} width={3} height={H} rx={1.5} fill={on ? "var(--color-accent)" : "transparent"} style={{ transition: "fill .2s" }} />
                <text x={n.x + 14} y={n.y + 25} fontSize={13} fontWeight={600} fill="var(--color-ink)" fontFamily="var(--font-inter)">
                  {n.title}
                </text>
                <text x={n.x + 14} y={n.y + 43} fontSize={10.5} fill="var(--color-muted)" fontFamily="var(--font-mono)">
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="min-h-[92px] border-t border-line px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div key={node.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
            <p className="text-sm font-semibold">{node.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-body">{node.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
