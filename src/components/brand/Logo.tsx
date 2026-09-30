/**
 * Marketlube wordmark — one line, white Poppins SemiBold "marketlube"
 * closed by a full stop whose gradient slowly cycles through the brand's
 * blue-hour range (cyan → electric → navy → near-black → logo indigo).
 * Live text, so it stays razor-sharp at any size; size it with font-size
 * (e.g. className="text-[1.625rem]"). Keyframes: .logo-dot in globals.css.
 */
import { cn } from "@/lib/cn";

export function Logo({
  className,
  tone = "light",
  title = "Marketlube",
}: {
  className?: string;
  tone?: "light" | "dark";
  title?: string;
}) {
  return (
    <span
      role="img"
      aria-label={title}
      className={cn(
        "inline-flex select-none items-baseline whitespace-nowrap font-semibold leading-none tracking-[-0.045em]",
        tone === "light" ? "text-white" : "text-[#04060e]",
        "text-[1.5rem]",
        className,
      )}
    >
      <span aria-hidden>marketlube</span>
      {/* .dot-lume: the dot's slow light loop (globals.css) */}
      <span aria-hidden className="dot-lume">
        <span className="logo-dot" />
      </span>
    </span>
  );
}

/** Square mark: the living full stop on a navy tile (favicon, tight spots) */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid size-8 place-items-center rounded-[28%] bg-[#04060e] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]",
        className,
      )}
    >
      <span className="logo-dot !m-0 !size-[42%]" />
    </span>
  );
}
