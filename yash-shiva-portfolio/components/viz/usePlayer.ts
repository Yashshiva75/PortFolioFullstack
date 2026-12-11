"use client";

import { useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

/** Steps through 0..total once the element is visible. `replay` restarts it. */
export function usePlayer(total: number, interval = 1200) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setStep(-1);
    let i = -1;
    const id = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= total) clearInterval(id);
    }, interval);
    return () => clearInterval(id);
  }, [inView, run, total, interval]);

  const replay = useCallback(() => setRun((r) => r + 1), []);
  return { ref, step, replay, done: step >= total };
}
