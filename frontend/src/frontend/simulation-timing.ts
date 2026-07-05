export const SIMULATION_TIMING = {
  customerPurchase: { minMs: 20_000, maxMs: 60_000 },
  ceoDecision: { minMs: 2 * 60_000, maxMs: 5 * 60_000 },
  oracleUpdate: { minMs: 10 * 60_000, maxMs: 15 * 60_000 },
  marketStatusUpdate: { minMs: 5 * 60_000, maxMs: 10 * 60_000 },
} as const;

export const randomIntervalMs = (range: { minMs: number; maxMs: number }) =>
  Math.floor(Math.random() * (range.maxMs - range.minMs + 1)) + range.minMs;

export const runRandomInterval = (
  task: () => void | Promise<void>,
  range: { minMs: number; maxMs: number }
) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  let cancelled = false;

  const schedule = () => {
    timeoutId = setTimeout(async () => {
      if (cancelled) return;
      try {
        await task();
      } finally {
        if (!cancelled) schedule();
      }
    }, randomIntervalMs(range));
  };

  schedule();

  return () => {
    cancelled = true;
    clearTimeout(timeoutId);
  };
};
