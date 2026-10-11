/**
 * A sample payment code: a QR-like pattern drawn from a seed, with the three finder squares, so an invoice or a
 * gate pass looks real. It encodes nothing and pays no one (the screens label it "sample, not payable"). Server-safe.
 */
import { hashSeed } from "./format";
import { u } from "./kit";

const N = 25;

const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);

export function SampleQr({ size = 96, seed = "construction", label = "Sample code (not payable)" }: { size?: number; seed?: string; label?: string }) {
  let h = hashSeed(seed);
  const cells: string[] = [];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (inFinder(x, y)) continue;
      h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
      h = (h ^ (h >>> 13)) >>> 0;
      if (h % 100 < 46) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  const finder = (x: number, y: number) => `M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z M${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} style={{ width: u(size), height: u(size), flex: "none", display: "block", background: "#FFFFFF", borderRadius: u(8) }} role="img" aria-label={label}>
      <path d={cells.join("")} fill="#15181E" />
      <path d={`${finder(0, 0)} ${finder(N - 7, 0)} ${finder(0, N - 7)}`} fill="#15181E" fillRule="evenodd" />
    </svg>
  );
}
