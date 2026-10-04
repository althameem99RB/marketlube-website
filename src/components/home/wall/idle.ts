/** Run `cb` in idle time, `timeout` ms away at most (Safari, no requestIdleCallback: 300 ms). Returns the cancel. */
export function idle(cb: () => void, timeout = 1500): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(cb, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(cb, 300);
  return () => window.clearTimeout(id);
}
