import siteJson from '../content/settings/site.json';
import hoursJson from '../content/settings/hours.json';
import homeJson from '../content/settings/home.json';
import donateJson from '../content/settings/donate.json';

export const site = siteJson;
export const hours = hoursJson;
export const home = homeJson;
export const donate = donateJson;

export const tel = (p: string) => 'tel:+1' + p.replace(/\D/g, '');
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

// "Today" in Denver, as YYYY-MM-DD, for date-limited notices (the closure
// alert and the Colorado Gives Day match). The build sets the first state;
// public/js/site.js re-checks in the browser so a stale build never shows an
// expired notice.
export const denverToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
export const isCurrent = (until?: string) => !until || denverToday() <= until;
