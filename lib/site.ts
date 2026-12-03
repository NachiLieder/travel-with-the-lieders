/**
 * Site-wide constants.
 *
 * SITE_URL resolves, in order, to:
 *  1. NEXT_PUBLIC_SITE_URL, if set explicitly;
 *  2. the project's production domain on Vercel (VERCEL_PROJECT_PRODUCTION_URL),
 *     which switches to the custom domain automatically once one is connected;
 *  3. localhost for local development.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const INSTAGRAM_URL = "https://www.instagram.com/iritlieder";
export const FACEBOOK_IRIT_URL = "https://www.facebook.com/irit.demri";
export const FACEBOOK_NACHI_URL = "https://www.facebook.com/lieder4/";
export const CONTACT_EMAIL = "i66demri@gmail.com";

/** Our trip-planning app for the next trip (hosted separately on Netlify). */
export const NEXT_TRIP_URL = "https://lieder-trips.netlify.app/";
export const NEXT_TRIP_LABEL = "הטיול הבא: תאילנד ווייטנאם";

/** Profiles that belong to us — used for links and for Google's `sameAs`. */
export const SOCIAL_PROFILES = [
  INSTAGRAM_URL,
  FACEBOOK_IRIT_URL,
  FACEBOOK_NACHI_URL,
];

/** Shown when a page has no photo of its own (home page hero). */
export const DEFAULT_SHARE_IMAGE =
  "/trips/dominican-republic-2024/gallery/13-cayo-levantado-beach.jpg";
