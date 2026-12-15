import { ChevronDown, HelpCircle } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Server-rendered accordion built on native <details>: no client JS, the answers
 * stay in the HTML for every visitor, and the first item starts open.
 */
export default function UKFaq({
  items,
  eyebrow = "FAQ · UK",
  title = "Questions about dating offers for UK visitors",
  subtitle = "Clear answers about this United Kingdom comparison page and how to use the listings responsibly.",
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <section id="faq" className="tdc-defer bg-[#0c1230] py-16 font-display text-cream sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87]">
            <HelpCircle size={14} />
            {eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-serif-accent text-lg italic text-cream/75 sm:text-xl">
            {subtitle}
          </p>
        </div>

        <div className="mt-14 divide-y divide-cream/10 border-y border-cream/10">
          {items.map((faq, index) => (
            <details key={faq.question} className="group" open={index === 0}>
              <summary className="flex min-h-12 w-full cursor-pointer list-none items-center justify-between gap-4 py-5 text-left sm:py-6 [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-bold sm:text-xl">{faq.question}</span>
                <ChevronDown
                  size={22}
                  className="shrink-0 text-[#ff2d87] transition duration-300 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="pb-6 leading-7 text-cream/75">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
