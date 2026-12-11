"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Window from "@/components/ui/Window";

type Line = { sql: string; kind?: "kw" | "end" };

const success: Line[] = [
  { sql: "BEGIN;", kind: "kw" },
  { sql: "INSERT INTO payments (policy_id, amount, status)\n  VALUES ('POL-1042', 18450, 'captured');" },
  { sql: "UPDATE policies SET status = 'active'\n  WHERE id = 'POL-1042';" },
  { sql: "INSERT INTO audit_log (entity, action)\n  VALUES ('POL-1042', 'payment.captured');" },
  { sql: "COMMIT;", kind: "end" },
];

const failure: Line[] = [
  success[0],
  success[1],
  { sql: "UPDATE policies SET status = 'active'\n  WHERE id = 'POL-1042';\n-- ERROR: policy locked by another session" },
  { sql: "ROLLBACK;", kind: "end" },
];

type State = "idle" | "running" | "committed" | "rolledback";

function Highlight({ sql }: { sql: string }) {
  const parts = sql.split(/(\b(?:BEGIN|INSERT|INTO|VALUES|UPDATE|SET|WHERE|COMMIT|ROLLBACK)\b|'[^']*'|--.*)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^(BEGIN|INSERT|INTO|VALUES|UPDATE|SET|WHERE|COMMIT|ROLLBACK)$/.test(p) ? (
          <span key={i} className="text-accent">{p}</span>
        ) : p.startsWith("'") ? (
          <span key={i} className="text-ok">{p}</span>
        ) : p.startsWith("--") ? (
          <span key={i} className="text-err">{p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

export default function Transaction() {
  const [fail, setFail] = useState(false);
  const [state, setState] = useState<State>("idle");
  const [step, setStep] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const script = fail ? failure : success;

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    setState("running");
    setStep(-1);
    let i = -1;
    timer.current = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= script.length - 1) {
        clearInterval(timer.current!);
        setState(fail ? "rolledback" : "committed");
      }
    }, 900);
  };

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  // what the tables look like right now
  const paymentPending = step >= 1 && state === "running";
  const paymentCommitted = state === "committed";
  const policyPending = !fail && step >= 2 && state === "running";
  const policyActive = state === "committed";
  const failedRow = fail && step >= 2 && state === "running";

  const pill =
    state === "committed" ? { t: "COMMITTED", c: "bg-ok-soft text-ok" } :
    state === "rolledback" ? { t: "ROLLED BACK", c: "bg-err-soft text-err" } :
    state === "running" ? { t: "IN TRANSACTION", c: "bg-accent-soft text-accent" } :
    { t: "IDLE", c: "bg-subtle text-muted" };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Window
        title="query.sql"
        right={<span className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${pill.c}`}>{pill.t}</span>}
      >
        <div className="min-h-[300px] bg-surface p-5 font-mono text-[12.5px] leading-6">
          {script.map((l, i) => (
            <motion.pre
              key={`${fail}-${i}`}
              initial={false}
              animate={{ opacity: step >= i || state === "idle" ? 1 : 0.3 }}
              className={`relative -mx-5 whitespace-pre-wrap px-5 ${
                step === i && state === "running" ? "bg-accent-soft" : ""
              } ${l.kind === "end" && state === "rolledback" ? "bg-err-soft" : ""} ${l.kind === "end" && state === "committed" ? "bg-ok-soft" : ""}`}
            >
              <span className="flex">
                <span className="mr-4 w-4 shrink-0 select-none text-right text-line-strong">{i + 1}</span>
                <span className="min-w-0 whitespace-pre-wrap"><Highlight sql={l.sql} /></span>
              </span>
            </motion.pre>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-body">
            <button
              role="switch"
              aria-checked={fail}
              onClick={() => { setFail((v) => !v); setState("idle"); setStep(-1); }}
              className={`relative h-5 w-9 rounded-full transition-colors ${fail ? "bg-err" : "bg-line-strong"}`}
            >
              <motion.span layout className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow ${fail ? "right-0.5" : "left-0.5"}`} />
            </button>
            Simulate a failure
          </label>
          <button
            onClick={run}
            disabled={state === "running"}
            className="rounded-md bg-ink px-4 py-1.5 text-sm font-medium text-white transition hover:bg-ink/85 disabled:opacity-50"
          >
            {state === "idle" ? "Run transaction" : state === "running" ? "Running…" : "Run again"}
          </button>
        </div>
      </Window>

      <div className="space-y-5">
        <TableCard name="payments" cols={["policy_id", "amount", "status"]}>
          <Row cells={["POL-1039", "12,300", "captured"]} />
          <AnimatePresence>
            {(paymentPending || paymentCommitted) && (
              <Row key="new" cells={["POL-1042", "18,450", "captured"]} pending={paymentPending} fresh={paymentCommitted} />
            )}
          </AnimatePresence>
        </TableCard>
        <TableCard name="policies" cols={["id", "holder", "status"]}>
          <Row cells={["POL-1039", "—", "active"]} />
          <Row
            cells={["POL-1042", "—", policyActive || policyPending ? "active" : "pending"]}
            pending={policyPending}
            fresh={policyActive}
            error={failedRow}
          />
        </TableCard>
        <p className="font-mono text-xs leading-relaxed text-muted">
          {state === "rolledback"
            ? "→ The update failed, so the payment insert was rolled back too. No half-written data."
            : state === "committed"
            ? "→ All three writes became visible together, atomically."
            : "Writes inside a transaction stay invisible to other sessions until COMMIT."}
        </p>
      </div>
    </div>
  );
}

function TableCard({ name, cols, children }: { name: string; cols: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-4 py-2.5 font-mono text-xs text-muted">public.{name}</div>
      <table className="w-full text-left font-mono text-[12px]">
        <thead>
          <tr className="border-b border-line text-muted">
            {cols.map((c) => <th key={c} className="px-4 py-2 font-normal">{c}</th>)}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function Row({ cells, pending, fresh, error }: { cells: string[]; pending?: boolean; fresh?: boolean; error?: boolean }) {
  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`border-b border-line transition-colors last:border-0 ${
        error ? "bg-err-soft text-err" : pending ? "bg-accent-soft/70 italic text-accent" : fresh ? "bg-ok-soft" : ""
      }`}
    >
      {cells.map((c, i) => <td key={i} className="px-4 py-2">{c}</td>)}
    </motion.tr>
  );
}
