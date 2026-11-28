import Link from "next/link";
import CountryNightPage from "@/components/country/common/CountryNightPage";
import UKOfferCard from "@/components/country/uk/UKOfferCard";
import USAComparisonTable from "@/components/country/usa/USAComparisonTable";
import { UK_PAGE_LAST_UPDATED, ukFaqs, ukOffers } from "@/data/countries/uk";
import { splitHubOffers } from "@/lib/splitHubOffers";

const ukCategories = [
  { href: "/gay-dating", label: "Gay dating" },
  { href: "/top-offers/adult", label: "Adult dating offers" },
  { href: "/top-offers/mature", label: "Mature dating" },
  { href: "/cozy-sites", label: "Cozy & niche sites" },
] as const;

const otherCountries = [
  { href: "/usa", label: "United States", flag: "🇺🇸" },
  { href: "/germany", label: "Germany", flag: "🇩🇪" },
  { href: "/france", label: "France", flag: "🇫🇷" },
  { href: "/canada", label: "Canada", flag: "🇨🇦" },
  { href: "/australia", label: "Australia", flag: "🇦🇺" },
  { href: "/denmark", label: "Denmark", flag: "🇩🇰" },
] as const;

const howWeRankItems = [
  { title: "Availability in the UK", text: "Whether each platform is listed for visitors comparing options with a UK focus." },
  { title: "Category", text: "Mature, adult dating, and trans dating listings shown in our inventory." },
  { title: "Public features", text: "Information providers share publicly about matching, chat, and signup." },
  { title: "Privacy information", text: "We point you to each provider’s own privacy policy and data practices. We do not invent privacy scores." },
  { title: "Pricing (where available)", text: "Free and paid options are set by the provider; we do not quote prices here." },
  { title: "Usability", text: "How clearly a platform presents its purpose and next steps before you join." },
];

const disclaimer =
  "TheDateCompass is an independent comparison site. We may earn a commission when you visit a platform through our links. Listed services are third-party providers for adults 18+. Always confirm current terms and eligibility on the destination site.";

export default function UKLandingPage() {
  const { featured, catalog } = splitHubOffers(ukOffers);
  const preview =
    featured[0]?.image ?? ukOffers[0]?.image ?? "/images/ai-model.webp";

  return (
    <CountryNightPage
      design="v2"
      ctaHref="#top-offer"
      eyebrow="UK · Adults 18+"
      title="Adult Dating Sites in the UK"
      subtitle="Dating offers for UK visitors."
      lastUpdated={
        <>
          Last updated:{" "}
          <time dateTime={UK_PAGE_LAST_UPDATED.iso}>{UK_PAGE_LAST_UPDATED.label}</time>
        </>
      }
      lede="A United Kingdom–focused shortlist of third-party dating listings from our catalog. TheDateCompass compares options — we do not operate these platforms."
      note="Compare categories and descriptions on this page, then confirm eligibility, privacy settings, and terms on each provider site before you register. Adults 18+ only."
      ctaLabel="View top picks"
      image={preview}
      imageAlt="UK dating offers preview"
      offerEyebrow="UK offers"
      offerTitle="Platforms to compare"
      offerDescription="A UK-focused shortlist spanning mature dating, adult dating, and trans dating. Open any card to visit the third-party site."
      featuredOffers={featured.map((offer) => (
        <UKOfferCard key={offer.slug} offer={offer} featured />
      ))}
      offers={catalog.map((offer) => (
        <UKOfferCard key={offer.slug} offer={offer} />
      ))}
      afterOffers={
        <>
          <p className="mx-auto mt-6 max-w-3xl text-center text-[11px] leading-5 text-cream/55">
            18+ only. TheDateCompass contains sponsored links. Selecting an offer redirects you to an independent third-party provider site.
          </p>
          <USAComparisonTable variant="uk" ukOffers={catalog} design="v2" featuredLabel="Top pick" />
        </>
      }
      methodology={
        <section id="how-we-rank" className="scroll-mt-20 border-t border-[#ff2d87]/15 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">Our approach</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">How we rank these sites</h2>
            <p className="mt-5 max-w-2xl font-serif-accent text-lg italic text-cream/65 sm:text-xl">
              We organise publicly listed information so you can compare UK-focused options in one place. We do not operate the dating services ourselves.
            </p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {howWeRankItems.map((item) => (
                <li key={item.title} className="rounded-3xl border border-[#ff2d87]/25 bg-[#141a3d] p-6">
                  <h3 className="text-xl font-extrabold tracking-tight text-cream">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-cream/55">
              For how we work with outbound links, see our{" "}
              <Link href="/affiliate-disclosure" className="font-semibold text-[#ff8aa8] underline-offset-4 hover:underline">
                affiliate disclosure
              </Link>
              .
            </p>
          </div>
        </section>
      }
      disclaimer={disclaimer}
      checklistHeading="h2"
      checklist={
        <>
          <li>
            <span className="font-semibold text-cream">Categories —</span> Align mature, adult dating, or trans dating listings with the experience you want.
          </li>
          <li>
            <span className="font-semibold text-cream">Audience fit —</span> Check who each offer says it is for before you invest time in a signup flow.
          </li>
          <li>
            <span className="font-semibold text-cream">Privacy controls —</span> Look for profile visibility options and clear ways to block or report accounts.
          </li>
          <li>
            <span className="font-semibold text-cream">Age requirements —</span> All offers on this page are for adults 18+. Confirm eligibility on the provider site.
          </li>
          <li>
            <span className="font-semibold text-cream">Destination terms —</span> Policies and features can change. Review current terms on the external platform.
          </li>
        </>
      }
      faqEyebrow="FAQ · UK"
      faqTitle="Questions about dating offers for UK visitors"
      faqSubtitle="Clear answers about this United Kingdom comparison page and how to use the listings responsibly."
      faqs={ukFaqs}
      guideId="uk-dating-guide"
      guideEyebrow="UK dating guide"
      guideTitle="How to compare adult dating and social platforms in the UK"
      guideDescription="An informational guide for United Kingdom visitors who want to shortlist third-party options carefully."
      guide={
        <>
          <p>
            Adult dating and social platforms are easier to evaluate when you separate intention from marketing. This UK page gathers a third-party shortlist so you can see, in one place, whether an offer is framed as mature dating, adult dating, or trans dating. TheDateCompass exists for that comparison moment. We do not run the platforms, host profiles, or manage registrations.
          </p>
          <p>
            Start by naming the experience you want. Some visitors prefer mature audiences; others want adult dating or inclusive trans dating spaces. Choosing a category first makes the listings below more useful.
          </p>
          <p>
            When you click Visit, you leave this site for a third-party destination. Review the provider’s terms and privacy policy before you register. Use privacy and blocking tools on the destination site and keep early conversations on-platform when possible.
          </p>
          <p>
            Treat this UK page as a comparison aid, not a substitute for your own checks. Verify live details on each destination site and use the country links at the bottom if you want to see how similar shortlists are arranged elsewhere.
          </p>
        </>
      }
      categoriesId="uk-related-categories"
      categoriesTitle="Explore dating categories in the UK"
      categoriesDescription="Browse existing category pages that match the offer themes on this UK shortlist."
      categories={[...ukCategories]}
      countriesTitleId="uk-other-countries"
      countries={[...otherCountries]}
    />
  );
}