import { ReactCountryFlag } from "react-country-flag";

/** Regional-indicator emoji ("🇩🇪") to ISO code ("DE"). */
function codeFromEmoji(emoji: string): string | null {
  const points = Array.from(emoji).map((char) => char.codePointAt(0) ?? 0);
  if (points.length !== 2 || points.some((p) => p < 127462 || p > 127487)) return null;
  return points.map((p) => String.fromCharCode(p - 127397)).join("");
}

type FlagProps = {
  /** ISO 3166-1 alpha-2 code, e.g. "DE". */
  code?: string;
  /** Flag emoji; converted to a code when `code` is not given. */
  emoji?: string;
  className?: string;
};

/**
 * Decorative flag image. Windows does not render flag emoji (visitors see "DE"
 * or "US" letters), so this uses SVG flags that look the same everywhere.
 */
export default function Flag({ code, emoji, className }: FlagProps) {
  const iso = (code ?? (emoji ? codeFromEmoji(emoji) : null))?.toUpperCase();
  if (!iso) return emoji ? <span aria-hidden>{emoji}</span> : null;

  return (
    <ReactCountryFlag
      svg
      countryCode={iso}
      aria-hidden
      className={className}
      style={{ width: "1.25em", height: "1em", borderRadius: "2px", objectFit: "cover" }}
    />
  );
}
