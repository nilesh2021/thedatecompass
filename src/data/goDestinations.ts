/**
 * Server-only CrakRevenue destination maps for `/go/[slug]`.
 * Public pages and client components must use `/go/<slug>` hrefs instead.
 */

import {
  BEIJOSQUENTES_TRACKING_URL,
  CHEEKYCRUSH_TRACKING_URL,
  DIRTYDATING_TRACKING_URL,
  FETISHPARTNER_TRACKING_URL,
  FREMDGEHEN69_TRACKING_URL,
  FUCKFINDER_TRACKING_URL,
  GAYBLOOM_TRACKING_URL,
  GONOUGHTY_TRACKING_URL,
  GRANNY_HUNTER_TRACKING_URL,
  HOOKUPFINDER_TRACKING_URL,
  HORUCISUSED_TRACKING_URL,
  MANFINDER_TRACKING_URL,
  MILFFINDER_TRACKING_URL,
  NAUGHTYCHARM_TRACKING_URL,
  REAL_SEX_CLUB_TRACKING_URL,
  SINGLEFLIRT_TRACKING_URL,
  SINPARTY_TRACKING_URL,
  TRANS_DATE_TRACKING_URL,
  WANNAHOOKUP_TRACKING_URL,
} from "@/data/affiliateTracking";
import { fetishPartnerCountryPages } from "@/data/fetishPartnerCountryPages";
import { fuckFinderCountryPages } from "@/data/fuckFinderCountryPages";
import { manfinderCountryPages } from "@/data/manfinderCountryPages";
import { realSexClubCountryPages } from "@/data/realSexClubCountryPages";

export const usaGoDestinations: Record<string, string> = {
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  cheekycrush: CHEEKYCRUSH_TRACKING_URL,
  gaybloom: GAYBLOOM_TRACKING_URL,
  naughtycharm: NAUGHTYCHARM_TRACKING_URL,
};

export const germanyGoDestinations: Record<string, string> = {
  dirtydating: DIRTYDATING_TRACKING_URL,
  fuckfinder: FUCKFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
  "fetishpartner-de": FETISHPARTNER_TRACKING_URL,
  fremdgehen69: FREMDGEHEN69_TRACKING_URL,
};

export const franceGoDestinations: Record<string, string> = {
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
};

export const canadaGoDestinations: Record<string, string> = {
  transdate: TRANS_DATE_TRACKING_URL,
  fuckfinder: FUCKFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  dirtydating: DIRTYDATING_TRACKING_URL,
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
  singleflirt: SINGLEFLIRT_TRACKING_URL,
  "fetishpartner-ca": FETISHPARTNER_TRACKING_URL,
};

export const australiaGoDestinations: Record<string, string> = {
  gonaughty: GONOUGHTY_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  dirtydating: DIRTYDATING_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
  fuckfinder: FUCKFINDER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  cheekycrush: CHEEKYCRUSH_TRACKING_URL,
};

export const ukGoDestinations: Record<string, string> = {
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  milffinder: MILFFINDER_TRACKING_URL,
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  cheekycrush: CHEEKYCRUSH_TRACKING_URL,
};

export const denmarkGoDestinations: Record<string, string> = {
  realsexclub: REAL_SEX_CLUB_TRACKING_URL,
  dirtydating: DIRTYDATING_TRACKING_URL,
  fuckfinder: FUCKFINDER_TRACKING_URL,
  grannyhunter: GRANNY_HUNTER_TRACKING_URL,
  manfinder: MANFINDER_TRACKING_URL,
  transdate: TRANS_DATE_TRACKING_URL,
  fetishpartner: FETISHPARTNER_TRACKING_URL,
};

export const beijosquentesGoDestinations: Record<string, string> = {
  beijosquentes: BEIJOSQUENTES_TRACKING_URL,
};

export const hookupfinderGoDestinations: Record<string, string> = {
  hookupfinder: HOOKUPFINDER_TRACKING_URL,
};

export const horucisusedGoDestinations: Record<string, string> = {
  horucisused: HORUCISUSED_TRACKING_URL,
};

export const wannahookupGoDestinations: Record<string, string> = {
  wannahookup: WANNAHOOKUP_TRACKING_URL,
};

export const sinpartyGoDestinations: Record<string, string> = {
  sinparty: SINPARTY_TRACKING_URL,
};

export const singleflirtGoDestinations: Record<string, string> = {
  singleflirt: SINGLEFLIRT_TRACKING_URL,
};

export const fuckFinderCountryDestinations: Record<string, string> =
  Object.fromEntries(
    fuckFinderCountryPages.map((page) => [page.goSlug, FUCKFINDER_TRACKING_URL]),
  );

export const manfinderCountryDestinations: Record<string, string> =
  Object.fromEntries(
    manfinderCountryPages.map((page) => [page.goSlug, MANFINDER_TRACKING_URL]),
  );

export const fetishPartnerCountryDestinations: Record<string, string> =
  Object.fromEntries(
    fetishPartnerCountryPages.map((page) => [
      page.goSlug,
      FETISHPARTNER_TRACKING_URL,
    ]),
  );

export const realSexClubCountryDestinations: Record<string, string> =
  Object.fromEntries(
    realSexClubCountryPages.map((page) => [
      page.goSlug,
      REAL_SEX_CLUB_TRACKING_URL,
    ]),
  );
