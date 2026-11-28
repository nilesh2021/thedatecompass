"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TrackedAffiliateLink from "@/components/affiliate/TrackedAffiliateLink";
import { trackAffiliateClick } from "@/lib/analytics";

type NightOfferCardProps = {
  name: string;
  category: string;
  description?: string;
  points?: string[];
  image: string;
  imageAlt?: string;
  href: string;
  country: string;
  detailHref?: string;
  detailLabel?: string;
  secondaryDetailHref?: string;
  secondaryDetailLabel?: string;
  /** Disclosure line such as "Anzeige / Sponsored". Omit on editorial listings. */
  kicker?: string;
  /** Opt-in redesigned layout. Omit to keep the original card. */
  design?: "v2";
  featured?: boolean;
  featuredLabel?: string;
  ctaLabel?: string;
};

const v2DetailLinkClass =
  "rounded text-xs font-bold uppercase tracking-[0.12em] text-[#ff8aa8] underline decoration-[#ff2d87]/40 underline-offset-4 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]";

function NightOfferCardV2({
  name,
  category,
  description,
  points,
  image,
  imageAlt = "",
  href,
  country,
  detailHref,
  detailLabel,
  secondaryDetailHref,
  secondaryDetailLabel,
  kicker,
  featured = false,
  featuredLabel = "Featured",
  ctaLabel = "Visit site",
}: NightOfferCardProps) {
  return (
    <article
      id={featured ? "top-offer" : undefined}
      className={`relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-3xl border bg-[#141a3d] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(255,45,135,0.22)] ${
        featured
          ? "border-[#ff2d87] shadow-[0_0_0_1px_rgba(255,45,135,0.6),0_14px_40px_rgba(255,45,135,0.25)]"
          : "border-[#ff2d87]/30 hover:border-[#ff2d87]/70"
      }`}
    >
      <TrackedAffiliateLink
        href={href}
        placement="card"
        country={country}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        aria-label={`Visit ${name} (opens in a new tab)`}
        className="group flex flex-1 flex-col rounded-3xl text-cream no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#ff2d87]"
        onClick={() => trackAffiliateClick(name, "card", country)}
      >
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
          <Image
            src={image}
            alt={imageAlt}
            width={640}
            height={400}
            loading={featured ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 400px"
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#141a3d] via-[#141a3d]/10 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            {featured ? (
              <span className="rounded-full bg-[#ff2d87] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                {featuredLabel}
              </span>
            ) : null}
            <span className="rounded-full bg-[#0c1230]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              18+
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
          {kicker ? (
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/80">
              {kicker}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-2xl font-extrabold tracking-tight sm:text-[1.65rem]">{name}</h3>
            <span className="rounded-full border border-[#ff2d87]/40 bg-[#ff2d87]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ff8aa8]">
              {category}
            </span>
          </div>
          {description ? (
            <p className="mt-2 line-clamp-2 text-[0.95rem] leading-6 text-cream/80">{description}</p>
          ) : null}
          {points?.length ? (
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-cream/80">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
          <span className="mt-auto pt-5">
            <span className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#ff2d87] px-6 text-sm font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_8px_24px_rgba(255,45,135,0.3)] transition group-hover:brightness-110 group-active:scale-[0.98]">
              {ctaLabel}
              <ArrowUpRight size={18} aria-hidden="true" className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>
      </TrackedAffiliateLink>
      {detailHref && detailLabel ? (
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-[#ff2d87]/20 px-5 py-3">
          <Link href={detailHref} className={v2DetailLinkClass}>
            {detailLabel}
          </Link>
          {secondaryDetailHref && secondaryDetailLabel ? (
            <Link href={secondaryDetailHref} className={v2DetailLinkClass}>
              {secondaryDetailLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export default function NightOfferCard(props: NightOfferCardProps) {
  if (props.design === "v2") return <NightOfferCardV2 {...props} />;
  const {
    name,
    category,
    description,
    points,
    image,
    imageAlt = "",
    href,
    country,
    detailHref,
    detailLabel,
    secondaryDetailHref,
    secondaryDetailLabel,
    kicker,
  } = props;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#ff2d87]/35 bg-[#141a3d]">
      <TrackedAffiliateLink
        href={href}
        placement="card"
        country={country}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="group flex flex-1 flex-col text-cream no-underline"
        onClick={() => trackAffiliateClick(name, "card", country)}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            width={640}
            height={400}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#141a3d] via-transparent to-transparent"
            aria-hidden="true"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[#0c1230]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            18+
          </span>
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
          {kicker ? (
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/75">
              {kicker}
            </p>
          ) : null}
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#ff2d87]">
            {category}
          </p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{name}</h3>
          {description ? (
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/75">{description}</p>
          ) : null}
          {points?.length ? (
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-white/75">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
          <span className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ff2d87] px-6 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-white shadow-[0_8px_24px_rgba(255,45,135,0.28)] transition group-hover:brightness-110">
            Open offer
            <ArrowUpRight size={16} />
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </div>
      </TrackedAffiliateLink>
      {detailHref && detailLabel ? (
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-[#ff2d87]/20 px-5 py-3">
          <Link
            href={detailHref}
            className="text-xs font-bold uppercase tracking-[0.12em] text-[#ff8aa8] underline decoration-[#ff2d87]/40 underline-offset-4 transition hover:text-white"
          >
            {detailLabel}
          </Link>
          {secondaryDetailHref && secondaryDetailLabel ? (
            <Link
              href={secondaryDetailHref}
              className="text-xs font-bold uppercase tracking-[0.12em] text-[#ff8aa8] underline decoration-[#ff2d87]/40 underline-offset-4 transition hover:text-white"
            >
              {secondaryDetailLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
