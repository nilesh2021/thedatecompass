import Link from "next/link";
import Footer from "@/components/Home/Footer";
import Header from "@/components/Home/Header";
import type { SeoLastUpdated, SeoRelatedLink } from "@/data/seo/seoTypes";

const linkClass =
  "font-semibold text-[#ff2d87] underline-offset-4 hover:underline";

export function SeoBreadcrumbs({
  items,
  ariaLabel = "Breadcrumb",
}: {
  items: { href: string; label: string }[];
  ariaLabel?: string;
}) {
  return (
    <nav aria-label={ariaLabel} className="text-sm text-white/55">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {index === items.length - 1 ? (
              <span className="text-white/80">{item.label}</span>
            ) : (
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SeoLastUpdatedLine({
  lastUpdated,
  label = "Last updated",
}: {
  lastUpdated: SeoLastUpdated;
  label?: string;
}) {
  return (
    <p className="text-sm text-white/50">
      {label}:{" "}
      <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
    </p>
  );
}

export function SeoRelatedBlock({
  hubHref,
  hubLabel,
  reviews,
}: {
  hubHref: string;
  hubLabel: string;
  reviews: SeoRelatedLink[];
}) {
  return (
    <section className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-2xl font-bold text-white">
          Keep exploring
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-white/70">
          <li>
            Country hub:{" "}
            <Link href={hubHref} className={linkClass}>
              {hubLabel}
            </Link>
          </li>
          {reviews.map((review) => (
            <li key={review.href}>
              <Link href={review.href} className={linkClass}>
                {review.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function SeoArticleChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050505] font-sans text-white">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export { linkClass as seoLinkClass };
