/**
 * Site-wide settings, routes and navigation.
 *
 * Only the homepage exists so far, so every other route points at "#". When a
 * page is added (say src/pages/about-us.astro), set its route here, e.g.
 * `aboutUs: '/about-us'`, and every link to it follows: header, footer,
 * buttons and cards.
 */

export const site = {
  name: 'Quantbot Technologies',
  legalName: 'Quantbot Technologies, LP',
  description:
    'At Quantbot, we are driven by our passion for quantitative trading and our commitment to delivering exceptional investment solutions.',
} as const;

export const routes = {
  home: '/',
  aboutUs: '#',
  ourStory: '#',
  ourTeam: '#',
  ourPeople: '#',
  platform: '#',
  qmmSetup: '#',
  researchProcess: '#',
  careers: '#',
  internships: '#',
  contactUs: '#',
  privacyNotice: '#',
  californiaPrivacyNotice: '#',
  disclosures: '#',
  gdprPrivacyNotice: '#',
  jobApplicantPrivacyPolicy: '#',
} as const;

export interface NavLink {
  label: string;
  href: string;
  /** Links in a dropdown under this one. */
  children?: NavLink[];
}

export const mainNav: NavLink[] = [
  {
    label: 'About Us',
    href: routes.aboutUs,
    children: [
      { label: 'Our Story', href: routes.ourStory },
      { label: 'Our Team', href: routes.ourTeam },
      { label: 'Our People', href: routes.ourPeople },
    ],
  },
  { label: 'Our Platform', href: routes.platform },
  { label: 'Careers', href: routes.careers },
  { label: 'Contact Us', href: routes.contactUs },
];

export const legalNav: NavLink[] = [
  { label: 'Privacy Notice', href: routes.privacyNotice },
  { label: 'California Privacy Notice', href: routes.californiaPrivacyNotice },
  { label: 'Disclosures and Disclaimers', href: routes.disclosures },
  { label: 'GDPR Privacy Notice', href: routes.gdprPrivacyNotice },
  { label: 'Job Applicant Privacy Policy', href: routes.jobApplicantPrivacyPolicy },
];

/** Whether `href` is the page being rendered, for `aria-current` on nav links. */
export function isCurrentPage(href: string, pathname: string): boolean {
  if (!href.startsWith('/')) return false;
  const normalize = (path: string) => path.replace(/\/+$/, '') || '/';
  return normalize(href) === normalize(pathname);
}
