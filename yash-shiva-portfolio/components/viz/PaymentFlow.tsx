"use client";

import { AnimatePresence, motion } from "framer-motion";
import Window from "@/components/ui/Window";
import { usePlayer } from "./usePlayer";

const lanes = ["Broker app", "API", "Gateway", "Customer", "PostgreSQL"];

/** from/to are lane indexes */
const messages = [
  { from: 0, to: 1, label: "POST /payments/link", note: "Broker requests a payment link for a quote" },
  { from: 1, to: 2, label: "create order", note: "Order created with PayU / Fibe" },
  { from: 1, to: 0, label: "201 · payment link", note: "Link returned and shared with the remote customer" },
  { from: 3, to: 2, label: "popup checkout", note: "Customer pays in a popup checkout" },
  { from: 2, to: 1, label: "callback · success", note: "Gateway notifies the API; status is verified" },
  { from: 1, to: 4, label: "BEGIN … COMMIT", note: "Payment recorded and policy activated in one transaction" },
  { from: 1, to: 0, label: "status: PAID", note: "Broker sees the policy as paid" },
];

const status = ["Draft", "Link created", "Link created", "Link shared", "Processing", "Verifying", "Recording", "Paid"];

export default function PaymentFlow() {
  const { ref, step, replay, done } = usePlayer(messages.length, 1300);
  const s = Math.max(0, Math.min(step + 1, status.length - 1));
  const paid = s === status.length - 1;

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
      <Window
        title="payment-flow.seq"
        right={
          <button onClick={replay} disabled={!done} className="font-mono text-xs text-muted transition hover:text-ink disabled:opacity-40">
            ↻ replay
          </button>
        }
      >
        <div className="overflow-x-auto">
          <div className="min-w-[620px] px-5 pb-6 pt-5">
            <div className="grid grid-cols-5 text-center">
              {lanes.map((l) => (
                <div key={l} className="mx-auto rounded-md border border-line bg-subtle px-2.5 py-1.5 font-mono text-[11px] text-body">
                  {l}
                </div>
              ))}
            </div>
            <div className="relative mt-2" style={{ height: messages.length * 44 + 16 }}>
              {lanes.map((l, i) => (
                <div key={l} className="absolute top-0 h-full w-px bg-line" style={{ left: `${10 + i * 20}%` }} />
              ))}
              {messages.map((m, i) => {
                const left = Math.min(m.from, m.to);
                const width = Math.abs(m.to - m.from) * 20;
                const rtl = m.to < m.from;
                const shown = i <= step;
                const current = i === step;
                return (
                  <div key={i} className="absolute" style={{ top: 14 + i * 44, left: `${10 + left * 20}%`, width: `${width}%` }}>
                    <motion.p
                      initial={false}
                      animate={{ opacity: shown ? 1 : 0.0 }}
                      className={`mb-1 text-center font-mono text-[11px] ${current ? "text-accent" : "text-body"}`}
                    >
                      {m.label}
                    </motion.p>
                    <div className="relative h-px">
                      <motion.div
                        initial={false}
                        animate={{ scaleX: shown ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute inset-0 ${rtl ? "origin-right" : "origin-left"} ${current ? "bg-accent" : "bg-ink"}`}
                      />
                      {shown && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                          className={`absolute -top-[4px] h-0 w-0 border-y-[4.5px] border-y-transparent ${rtl ? "left-0 border-r-[7px]" : "right-0 border-l-[7px]"} ${current ? "border-l-accent border-r-accent" : "border-l-ink border-r-ink"}`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Window>

      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-muted">payment</p>
            <AnimatePresence mode="wait">
              <motion.span
                key={status[s]}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${paid ? "bg-ok-soft text-ok" : "bg-subtle text-body"}`}
              >
                {status[s]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-tight">Policy premium</p>
          <p className="text-sm text-muted">Broker-initiated payment link</p>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-subtle">
            <motion.div className={`h-full ${paid ? "bg-ok" : "bg-accent"}`} animate={{ width: `${(s / (status.length - 1)) * 100}%` }} transition={{ duration: 0.6 }} />
          </div>
        </div>
        <div className="flex-1 rounded-xl border border-line bg-surface p-5">
          <p className="font-mono text-xs text-muted">event log</p>
          <ol className="mt-3 space-y-2.5">
            {messages.map((m, i) => (
              <motion.li
                key={i}
                initial={false}
                animate={{ opacity: i <= step ? 1 : 0.25 }}
                className="flex gap-3 text-sm"
              >
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${i < step || (i === step && done) ? "bg-ok" : i === step ? "bg-accent" : "bg-line-strong"}`} />
                <span className="text-body">{m.note}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
