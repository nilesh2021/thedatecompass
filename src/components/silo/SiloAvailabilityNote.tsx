import { Fragment } from "react";
import SiloCta from "@/components/silo/SiloCta";
import type { SiloResolvedNote } from "@/data/silo/types";

const TONE_CLASS = {
  /** On the dark page background and cards. */
  dark: "border-amber-300/35 bg-amber-300/10 text-amber-100",
  /** On the pink bottom CTA box. */
  accent: "border-white/40 bg-black/20 text-white",
} as const;

/**
 * Device or country restriction for a platform, with tracked links to
 * platforms that take the visitor instead. Renders nothing without a note.
 */
export default function SiloAvailabilityNote({
  note,
  placement,
  fallbackCountry,
  tone = "dark",
  className = "",
}: {
  note?: SiloResolvedNote;
  /** The silo's fallback placement. */
  placement: string;
  fallbackCountry?: string;
  tone?: keyof typeof TONE_CLASS;
  className?: string;
}) {
  if (!note) return null;

  return (
    <p
      role="note"
      className={`rounded-xl border px-3 py-2 text-xs leading-5 ${TONE_CLASS[tone]} ${className}`.trim()}
    >
      <strong className="font-bold">{note.note}</strong>{" "}
      {note.fallbackPrompt}{" "}
      {note.fallbacks.map((fallback, index) => (
        <Fragment key={fallback.goHref}>
          {index > 0 ? " or " : null}
          <SiloCta
            href={fallback.goHref}
            offerName={fallback.name}
            placement={placement}
            fallbackCountry={fallbackCountry}
            variant="link"
          >
            {fallback.name}
          </SiloCta>
        </Fragment>
      ))}
      .
    </p>
  );
}
