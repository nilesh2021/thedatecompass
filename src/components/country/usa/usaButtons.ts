const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87]";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#ff2d87] font-bold text-white shadow-[0_8px_24px_rgba(255,45,135,0.28)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0";

/** Primary "Visit [Offer name]" button used on cards and the Top 3 box (48px tall, full width). */
export const USA_VISIT_BUTTON = `${BASE} min-h-12 w-full px-6 py-3 text-base ${FOCUS}`;

/** Same look at table size (44px tall on touch screens, 40px from md). */
export const USA_VISIT_BUTTON_TABLE = `${BASE} min-h-11 px-5 py-2 text-sm md:min-h-10 ${FOCUS}`;
