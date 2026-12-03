/** Text wordmark for Hearth & Hue. */
export default function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-display text-[1.65rem] font-medium tracking-wide ${tone === "dark" ? "text-oat" : "text-ink"}`}>
        Hearth <span className={`italic ${tone === "dark" ? "text-peach" : "text-terra-deep"}`}>&amp;</span> Hue
      </span>
      <span className={`mt-1 text-[0.58rem] font-bold uppercase tracking-[0.42em] ${tone === "dark" ? "text-peach" : "text-terra-deep"}`}>Home · Living</span>
    </span>
  );
}
