import { Info } from "lucide-react";
import type { ReactNode } from "react";

/** A visible legal notice. Used on pages where a visitor might otherwise mistake the content for real advice. */
export default function Notice({ children }: { children: ReactNode }) {
  return (
    <p role="note" className="flex gap-3 rounded border border-terra-deep/40 bg-white p-4 text-sm leading-6 text-ink">
      <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-terra-deep" />
      <span>{children}</span>
    </p>
  );
}
