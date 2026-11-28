import Link from "next/link";

const nicheLinkClass =
  "text-sm font-semibold text-[#ff8aa8] underline decoration-[#ff2d87]/40 underline-offset-4 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]";

const canadaNichePages = [
  { href: "/canada/manfinder", label: "Manfinder (gay dating)" },
  { href: "/canada/fetishpartner", label: "FetishPartner guide" },
  { href: "/canada/transdate-review", label: "TransDate review" },
  { href: "/canada/milffinder-review", label: "MilfFinder review" },
  { href: "/canada/grannyhunter-review", label: "Grannyhunter review" },
  { href: "/canada/dirtydating-review", label: "DirtyDating review" },
] as const;

export default function CanadaOtherNiches() {
  return (
    <section
      aria-labelledby="canada-other-niches-heading"
      className="mx-auto mt-12 max-w-3xl border-t border-[#ff2d87]/20 pt-10 text-center"
    >
      <h2 id="canada-other-niches-heading" className="text-lg font-extrabold tracking-tight text-cream sm:text-xl">
        Other niches
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-cream/75">
        More Canada-focused guides and reviews elsewhere on TheDateCompass. These are not part of the shortlist above.
      </p>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {canadaNichePages.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={nicheLinkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}