import { Fragment } from "react";
import CreatorCta from "@/components/creators/CreatorCta";
import {
  getCreatorPlatform,
  type CreatorPlatform,
} from "@/data/creators/platforms";

const TONE_CLASS = {
  /** On the dark page background and cards. */
  dark: "border-amber-300/35 bg-amber-300/10 text-amber-100",
  /** On the pink bottom CTA box. */
  accent: "border-white/40 bg-black/20 text-white",
} as const;

/**
 * Device restriction for a platform, with tracked links (placement
 * creators_fallback) to platforms that take the visitor's device instead.
 * Renders nothing for platforms without a restriction.
 */
export default function CreatorDeviceNote({
  platform,
  fallbackCountry,
  tone = "dark",
  className = "",
}: {
  platform: Pick<CreatorPlatform, "deviceLimit">;
  fallbackCountry?: string;
  tone?: keyof typeof TONE_CLASS;
  className?: string;
}) {
  const limit = platform.deviceLimit;
  if (!limit) return null;

  return (
    <p
      role="note"
      className={`rounded-xl border px-3 py-2 text-xs leading-5 ${TONE_CLASS[tone]} ${className}`.trim()}
    >
      <strong className="font-bold">{limit.note}</strong>{" "}
      {limit.fallbackPrompt}{" "}
      {limit.fallbackIds.map((id, index) => {
        const fallback = getCreatorPlatform(id);
        return (
          <Fragment key={id}>
            {index > 0 ? " or " : null}
            <CreatorCta
              href={fallback.goHref}
              offerName={fallback.name}
              placement="creators_fallback"
              fallbackCountry={fallbackCountry}
              variant="link"
            >
              {fallback.name}
            </CreatorCta>
          </Fragment>
        );
      })}
      .
    </p>
  );
}
