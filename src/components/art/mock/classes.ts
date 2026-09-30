/**
 * Class names for the code-drawn mockups: `s.board` → "mk-board". The
 * rules live in the global, mk- prefixed stylesheet in mock-css.ts (it was
 * mock.module.css; see there for why). Reads like the CSS module did, so
 * the mock components keep `s.x` / `s[\`pk_${shape}\`]`.
 */
const s: Readonly<Record<string, string>> = new Proxy({} as Record<string, string>, {
  get: (_, key) => (typeof key === "string" ? `mk-${key}` : undefined),
});

export default s;
