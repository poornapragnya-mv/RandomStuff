// Site configuration. Everything revenue-related is OFF until a real value is filled in,
// so the live site never shows a broken buy button, fake affiliate link or empty ad slot.
export default {
  siteName: 'MakerMargin',
  tagline: 'Pricing & profit calculators for handmade sellers',
  // Absolute URL the site is served from (ends with /). Override with SITE_URL when building.
  siteUrl: process.env.SITE_URL || 'https://poornapragnya-mv.github.io/RandomStuff/',
  updated: '2026-12-17',
  updatedLabel: 'December 2026',

  // Contact. Leave contactEmail empty until you have a dedicated inbox for the business.
  contactEmail: '',
  contactUrl: 'https://github.com/poornapragnya-mv/RandomStuff/issues/new?title=MakerMargin%3A%20',

  // Paid workbook (Pro). When buyUrl is set (e.g. a Payhip product link), the Pro offer appears
  // site-wide. Until then only the free Starter workbook is offered.
  workbook: { proPrice: '$9', buyUrl: '' },

  // Optional tip jar (Ko-fi / Buy Me a Coffee page URL).
  tipUrl: '',

  // Google AdSense publisher id, e.g. "ca-pub-1234567890123456". Empty = no ad code, no ads.txt.
  adsenseClient: '',

  // Privacy-friendly analytics. GoatCounter site code ("makermargin" for makermargin.goatcounter.com).
  goatcounter: '',

  // Affiliate links. Empty = the plain, non-affiliate link is used and no disclosure badge shows.
  affiliates: {
    printful: '',
    printify: '',
    etsyTools: '', // e.g. eRank / Marmalead partner link
    canva: '',
    pirateship: '',
  },
};
