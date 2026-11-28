"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import UsaAffiliateLink from "@/components/country/usa/UsaAffiliateLink";
import { getUsaReviewHref, type UsaOffer } from "@/data/usaOffers";

export default function UsaOfferGridCard({
  offer,
  topPick = false,
  topPickId,
}: {
  offer: UsaOffer;
  topPick?: boolean;
  topPickId?: string;
}) {
  const reviewHref = offer.guideHref ?? getUsaReviewHref(offer);
  const reviewLabel = offer.guideHref ? offer.guideLabel ?? "Learn more" : "Read review";
  const keyFocus = offer.keyFocus;
  const highlight = topPick || offer.featured;

  return (
    <article
      id={topPickId}
      className={`group relative flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-3xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(255,61,110,0.18)] ${
        highlight
          ? "border-brand-rose/40 bg-gradient-to-b from-brand-rose/[0.08] via-white/[0.03] to-white/[0.02] shadow-[0_12px_36px_rgba(255,61,110,0.12)] hover:border-brand-rose/70"
          : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
      }`}
    >
      <div>
        <div className="relative h-56 overflow-hidden rounded-t-3xl bg-ink-soft">
          <Image
            src={offer.image}
            alt={`${offer.name} — ${offer.category} platform listed for USA visitors`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-black/30 to-transparent" />
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-mint/90 backdrop-blur-md">
              {offer.category}
            </span>
            {topPick ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-rose px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg shadow-brand-rose/40">
                <Sparkles size={11} aria-hidden />
                Top pick
              </span>
            ) : highlight ? (
              <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/70 backdrop-blur-md">
                Featured
              </span>
            ) : (
              <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/70 backdrop-blur-md">
                Listed for USA
              </span>
            )}
          </div>
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
            <div className="rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm">
              {offer.badge}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-medium text-white/75">
              <ShieldCheck size={13} className="text-brand-mint/80" aria-hidden />
              <span>Listed for USA</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-brand-rose-soft">
              {offer.name}
            </h3>
            <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
              {offer.country ?? "USA"}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {offer.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/60"
              >
                {tag}
              </span>
            ))}
          </div>
          {keyFocus ? (
            <p className="mt-3 text-xs font-medium text-white/55">
              <span className="text-white/40">Key focus: </span>
              {keyFocus}
            </p>
          ) : null}
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/65">{offer.description}</p>
          <div className="mt-4">
            {reviewHref ? (
              <Link
                href={reviewHref}
                className="text-sm font-semibold text-brand-rose-soft underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose"
              >
                {reviewLabel}
              </Link>
            ) : (
              <span className="text-sm text-white/45">Review coming soon</span>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 pt-0">
        <UsaAffiliateLink
          href={offer.href}
          offerName={offer.name}
          placement="card"
          className="group/btn flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ff2d87] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(255,45,135,0.28)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]"
        >
          <span className="flex w-full items-center justify-center gap-2">
            <span>Open offer</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/25 text-white transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
              <ArrowUpRight size={16} aria-hidden />
            </span>
          </span>
        </UsaAffiliateLink>
        <p className="mt-2.5 text-center text-[10px] tracking-wide text-white/55">
          18+ adults only · External third-party site
        </p>
      </div>
    </article>
  );
}