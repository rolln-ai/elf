// Settings and page copy edited in the CMS (src/content/settings/*.json and
// src/content/pages/*.json). Validated at build time, so a bad edit fails the
// build instead of breaking a page.
import { z } from 'astro/zod';
import siteRaw from '../content/settings/site.json';
import alertRaw from '../content/settings/alert.json';
import hoursRaw from '../content/settings/hours.json';
import homeRaw from '../content/settings/home.json';

// https, a path on this site, tel: or mailto:. Never javascript: or http:.
const href = z.string().refine((v) => /^(https:\/\/|\/(?!\/)|#|tel:|mailto:)/.test(v), 'Links must start with https://, /, #, tel: or mailto:');
const optionalHref = z.union([z.literal(''), href]).default('');
const https = z.string().url().refine((v) => v.startsWith('https://'), 'Links must start with https://');
// Money links may only go to the donation hosts Westside CARES already uses.
const DONATION_HOSTS = ['www.paypal.com', 'www.coloradogives.org', 'campaign.givepikespeak.org', 'emptystockingfundco.org'];
const donation = https.refine((v) => DONATION_HOSTS.includes(new URL(v).hostname), `Donation links must go to ${DONATION_HOSTS.join(', ')}`);
const link = z.object({ label: z.string().min(1), url: href });
const md = z.string().default('');

export const site = z
  .object({
    name: z.string(),
    tagline: z.string(),
    summary: z.string(),
    mission: z.string(),
    vision: z.string(),
    values: z.string(),
    /** The footer's history block: a heading and a few sentences from their History page. */
    history: z.object({ title: z.string(), text: z.string() }),
    address: z.object({ street: z.string(), city: z.string(), region: z.string(), postalCode: z.string() }),
    mapUrl: https,
    phone: z.string(),
    email: z.string().email(),
    links: z.object({
      donate: donation,
      coloradoGives: donation,
      givePikesPeak: donation,
      emptyStockingFund: donation,
      shop: https,
      amazonWishlist: https,
      kingSoopers: https,
      vehicleDonation: https,
      newsletter: https,
      rackCard: href,
    }),
    social: z.object({ facebook: https, instagram: https, threads: https, linkedin: https, youtube: https }),
  })
  .parse(siteRaw);

export const alert = z
  .object({
    enabled: z.boolean(),
    message: z.string().default(''),
    linkLabel: z.string().default(''),
    linkUrl: optionalHref,
    /** Last day to show it (YYYY-MM-DD, Denver time). Empty = until switched off. */
    until: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]).default(''),
  })
  .parse(alertRaw);

export const hours = z
  .object({
    hours: z.string(),
    days: z.array(z.object({ day: z.enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']), opens: z.string().regex(/^\d{2}:\d{2}$/), closes: z.string().regex(/^\d{2}:\d{2}$/) })),
    preference: z.string(),
    areaIntro: z.string(),
    boundaries: z.array(z.string()),
    areaDescription: z.string(),
    areaCharacter: z.string(),
    weather: md,
    closuresNote: z.string(),
    closures: z.array(z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), label: z.string(), kind: z.enum(['holiday', 'training']).default('holiday') })),
    flyer: z.string(),
  })
  .parse(hoursRaw);

const portrait = z.object({ file: z.string(), alt: z.string().min(1) });
export const home = z
  .object({
    headline: z.string(),
    lede: z.string(),
    getHelp: z.object({ title: z.string(), text: z.string(), label: z.string() }),
    giveHelp: z.object({ title: z.string(), text: z.string(), short: z.string(), label: z.string() }),
    portraitCaption: z.string(),
    fence: z.array(portrait).min(1),
    servicesIntro: z.string(),
    neighborsTitle: z.string(),
    neighbors: z.array(portrait),
    quote: z.string(),
    quoteBy: z.string(),
    giveTitle: z.string(),
    giveRows: z.array(z.object({ title: z.string(), text: z.string(), url: href })),
    inKindFact: z.string(),
    campaign: z.object({ enabled: z.boolean(), title: z.string(), text: z.string().default(''), url: donation, until: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]).default('') }),
    communitiesTitle: z.string(),
    history: z.string(),
    eventsTitle: z.string(),
    subscribeLabel: z.string(),
  })
  .parse(homeRaw);

// ------------------------------------------------------------------ pages
const section = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  heading: z.string(),
  body: md,
  links: z.array(link).default([]),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
  imageUrl: optionalHref,
});
const pageBase = {
  title: z.string(),
  navTitle: z.string().optional(),
  summary: z.string().default(''),
  description: z.string(),
  lede: md,
  sections: z.array(section).default([]),
  listIntro: z.string().default(''),
};

const pageFiles = import.meta.glob<{ default: unknown }>('../content/pages/*.json', { eager: true });
const raw = (id: string) => {
  const m = pageFiles[`../content/pages/${id}.json`];
  if (!m) throw new Error(`Missing src/content/pages/${id}.json`);
  return m.default;
};
const basic = z.object(pageBase);

export const pages = {
  getHelp: basic.extend({ servicesIntro: z.string() }).parse(raw('get-help')),
  food: basic
    .extend({
      pantriesTitle: z.string(),
      pantries: z.array(z.object({ day: z.string(), name: z.string(), times: z.array(z.string()), note: z.string().default(''), directions: optionalHref, image: z.string().default('') })),
    })
    .parse(raw('food')),
  clothing: basic.parse(raw('clothing-hygiene-mail')),
  health: basic.extend({ team: z.array(z.object({ name: z.string(), role: z.string(), photo: z.string().default('') })) }).parse(raw('health')),
  rent: basic.parse(raw('rent-utilities')),
  seasonal: basic.parse(raw('seasonal')),
  referrals: basic.parse(raw('referrals')),
  giveHelp: basic.extend({ paths: z.array(z.object({ title: z.string(), url: href })) }).parse(raw('give-help')),
  donate: basic.extend({ donateLabel: z.string(), paths: z.array(z.object({ title: z.string(), url: href })) }).parse(raw('donate')),
  financial: basic.extend({ campaigns: z.array(z.object({ name: z.string(), url: donation })) }).parse(raw('financial')),
  inKind: basic.parse(raw('in-kind')),
  volunteer: basic.extend({ statusLead: z.string().default(''), status: md, statusLinks: z.array(link) }).parse(raw('volunteer')),
  volunteerInquiry: basic.extend({ heading: z.string() }).parse(raw('volunteer-inquiry')),
  about: basic.parse(raw('about')),
  history: basic.extend({ body: md }).parse(raw('history')),
  leadership: basic
    .extend({
      communitiesIntro: z.string(),
      communities: z.array(z.object({ name: z.string(), url: z.union([z.literal(''), https]).default(''), logo: z.string().default('') })),
      boardIntro: z.string(),
      board: z.array(z.object({ role: z.string(), names: z.array(z.string()) })),
      award: z.object({ heading: z.string(), caption: z.string(), videoNote: z.string(), video: z.string().regex(/^[A-Za-z0-9_-]+$/), videoTitle: z.string(), quote: z.string(), quoteBy: z.string() }),
      staffIntro: z.string(),
      staff: z.array(z.object({ name: z.string(), role: z.string(), photo: z.string().default('') })),
    })
    .parse(raw('leadership')),
  reports: basic.extend({ annualReports: z.array(link), forms990: z.array(link) }).parse(raw('reports')),
  newsVideos: basic
    .extend({
      signupLabel: z.string(),
      newsletters: z.array(z.object({ year: z.string(), title: z.string(), url: href, topics: z.string().default('') })),
      videosIntro: z.string(),
      videos: z.array(z.object({ provider: z.enum(['youtube', 'vimeo']), id: z.string().regex(/^[A-Za-z0-9_-]+$/), title: z.string() })),
      socialIntro: z.string(),
    })
    .parse(raw('news-videos')),
  events: basic.extend({ noUpcoming: z.string().default(''), pastIntro: z.string() }).parse(raw('events')),
  saintArnold: basic
    .extend({
      body: md,
      sponsorsIntro: z.string(),
      titleSponsor: z.object({ name: z.string(), url: optionalHref, logo: z.string().default('') }),
      sponsorTiers: z.array(z.object({ tier: z.string(), sponsors: z.array(z.object({ label: z.string(), url: z.union([z.literal(''), https]).default('') })) })),
    })
    .parse(raw('saint-arnold')),
};

// ------------------------------------------------------------------ helpers
export const TZ = 'America/Denver';
export const phoneHref = (p: string) => 'tel:+1' + p.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

/** Today's date in Denver as YYYY-MM-DD (build time). */
export const denverToday = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

/** Closures from today on (Denver). Past closures drop off by themselves. */
export const upcomingClosures = (today = denverToday()) => hours.closures.filter((c) => c.date >= today).sort((a, b) => a.date.localeCompare(b.date));

/** "Thursday, December 24, 2026" for a YYYY-MM-DD date. */
export const longDate = (ymd: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(ymd + 'T00:00:00Z'));

export const alertActive = (today = denverToday()) => alert.enabled && alert.message.trim() !== '' && (!alert.until || alert.until >= today);
