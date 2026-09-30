/**
 * ZAJEL customs portal — an illustrative CONCEPT SCREEN, clearly labelled.
 * Sample data only (docs/research/zajel.md §6.4): a fictional company,
 * generic ports as labels, and the worked duty maths from public rules
 * (5% of CIF; import VAT 5% of CIF + duty). No ZAJEL logo, no real
 * declaration numbers, no people. Plain HTML so it stays crisp and light.
 */
const STEPS = [
  "Draft",
  "Submitted",
  "Documents verified",
  "Declaration filed",
  "Assessment",
  "Payment",
  "Released",
  "Delivered",
];
const CURRENT = 3;

const DOCS: { name: string; state: "Verified" | "Uploaded" | "Missing" }[] = [
  { name: "Commercial invoice", state: "Verified" },
  { name: "Packing list", state: "Verified" },
  { name: "Bill of lading", state: "Uploaded" },
  { name: "Certificate of origin", state: "Missing" },
];

const STATE_BG = { Verified: "#3cd282", Uploaded: "#f1ece2", Missing: "#ff5b4a" } as const;

const ESTIMATE: { label: string; value: string; strong?: boolean }[] = [
  { label: "Invoice value", value: "40,000.00" },
  { label: "Freight + insurance", value: "2,900.00" },
  { label: "CIF value", value: "42,900.00", strong: true },
  { label: "Customs duty · 5% of CIF", value: "2,145.00" },
  { label: "Import VAT · 5% of CIF + duty", value: "2,252.25" },
  { label: "Duty + VAT", value: "4,397.25", strong: true },
];

export function CustomsConcept() {
  return (
    <div
      role="img"
      aria-label="Concept screen with sample data: a customs declaration showing its status timeline, a document checklist and a duty and VAT estimate"
      className="overflow-hidden rounded-[8px] bg-white text-[#0b0d12]"
    >
      <div aria-hidden>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-black/10 px-4 py-3 sm:px-5">
          <div>
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-black/50">
              Declaration · sample
            </p>
            <p className="mt-0.5 text-[0.9375rem] font-semibold tracking-[-0.01em]">Sample Trading LLC</p>
          </div>
          <p className="text-[0.75rem] text-black/60">Import to local · Sea freight · Jebel Ali</p>
        </div>

        <ol className="grid grid-cols-4 gap-x-2 gap-y-3 border-b border-black/10 px-4 py-4 sm:grid-cols-8 sm:px-5">
          {STEPS.map((step, i) => (
            <li key={step} className="flex flex-col gap-2">
              <span
                className="h-1 rounded-full"
                style={{
                  background: i < CURRENT ? "#0b0d12" : i === CURRENT ? "#ff6b2c" : "rgba(11,13,18,0.12)",
                }}
              />
              <span className={i <= CURRENT ? "text-[0.6875rem] leading-tight" : "text-[0.6875rem] leading-tight text-black/45"}>
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div className="grid sm:grid-cols-2">
          <div className="border-b border-black/10 px-4 py-4 sm:border-b-0 sm:border-r sm:px-5">
            <p className="text-[0.75rem] font-semibold">Documents</p>
            <ul className="mt-2">
              {DOCS.map((d) => (
                <li key={d.name} className="flex items-center justify-between gap-3 border-b border-black/[0.06] py-2 text-[0.75rem] last:border-b-0">
                  <span>{d.name}</span>
                  <span className="rounded-[4px] px-1.5 py-0.5 text-[0.6875rem] font-medium" style={{ background: STATE_BG[d.state] }}>
                    {d.state}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="px-4 py-4 sm:px-5">
            <p className="text-[0.75rem] font-semibold">
              Duty estimate <span className="font-normal text-black/50">· AED</span>
            </p>
            <dl className="mt-2">
              {ESTIMATE.map((row) => (
                <div
                  key={row.label}
                  className={
                    row.strong
                      ? "flex justify-between gap-3 border-b border-black/[0.06] py-1.5 text-[0.75rem] font-semibold last:border-b-0"
                      : "flex justify-between gap-3 border-b border-black/[0.06] py-1.5 text-[0.75rem] text-black/70 last:border-b-0"
                  }
                >
                  <dt>{row.label}</dt>
                  <dd className="tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2.5 text-[0.6875rem] leading-snug text-black/55">
              Estimate only. Final amounts are set by customs at assessment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
