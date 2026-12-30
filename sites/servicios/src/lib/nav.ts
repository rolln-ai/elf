import site from '../content/site.json';

/** The site map: header menu and footer. */
export const MENU: [string, [string, string][]][] = [
  ['Get help', [
    ['All services', '/what-we-do/'],
    ['Food and clothing', '/essentials/'],
    ['Healthy Food for Denver’s Kids', '/healthy-food-for-denvers-kids-partnership/'],
    ['Health services', '/health-services/'],
    ['Behavioral health', '/behavioral-health/'],
    ['Sexual health', '/sexual-health/'],
    ['Healthcare access', '/healthcare-access/'],
    ['STAR crisis response', '/star/'],
    ['Career development', '/economic-development/'],
    ['Victim support', '/victim-support/'],
    ['Re-entry program', '/re-entry-program/'],
    ['Youth initiatives', '/for-youth/'],
    ['Community Calendar', '/events/'],
  ]],
  ['Who we are', [
    ['About Servicios', '/about/'],
    ['Our team', '/ourstaff/'],
    ['Board of directors', '/board-of-directors/'],
    ['Reports & news', '/reportsnews/'],
    ['FAQs', '/faqs/'],
    ['Contact us', '/contact-us/'],
  ]],
  ['Get involved', [
    ['Volunteer and careers', '/get-involved/'],
    ['Internships', '/internships/'],
    ['Partner with us', '/takeaction/'],
    ['Raíces Latinas Gala', '/gala2025/'],
    ['Donate', site.donate],
  ]],
];
