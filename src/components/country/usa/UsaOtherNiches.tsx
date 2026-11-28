import Link from "next/link";

const linkClass =
  "text-sm font-semibold text-brand-rose-soft underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose";

const usaExtraPages = [
  { href: "/usa/manfinder", label: "Manfinder guide" },
  { href: "/usa/gaybloom", label: "GayBloom guide" },
  { href: "/usa/fuckfinder", label: "FuckFinder guide" },
  { href: "/usa/cheekycrush-review", label: "CheekyCrush review" },
  { href: "/usa/naughtycharm-review", label: "NaughtyCharm review" },
  { href: "/usa/gaybloom-review", label: "GayBloom review" },
  { href: "/usa/grannyhunter-review", label: "Grannyhunter review" },
  { href: "/usa/transdate-review", label: "TransDate review" },
  { href: "/usa/milffinder-review", label: "MilfFinder review" },
  { href: "/usa/realsexclub-review", label: "RealSexClub review" },
] as const;

export default function UsaOtherNiches() {
  return (
    <section
      aria-labelledby="usa-other-niches-heading"
      className="mx-auto mt-12 max-w-4xl border-t border-white/10 px-6 pt-10 text-center sm:px-8"
    >
      <h2 id="usa-other-niches-heading" className="font-serif text-xl font-bold text-white sm:text-2xl">
        More USA guides and reviews
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/60">
        Deeper reads and niche landing pages elsewhere on TheDateCompass.
      </p>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {usaExtraPages.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}