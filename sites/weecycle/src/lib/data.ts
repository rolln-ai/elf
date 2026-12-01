// Single-file settings edited in the CMS (src/content/settings/*.json).
// Validated at build time so a bad edit fails the build instead of the page.
import { z } from 'astro/zod';
import siteRaw from '../content/settings/site.json';
import campaignRaw from '../content/settings/campaign.json';
import impactRaw from '../content/settings/impact.json';
import gearRaw from '../content/settings/gear.json';
import villageRaw from '../content/settings/village.json';
import helpRaw from '../content/settings/help.json';
import teamRaw from '../content/settings/team.json';
import homeRaw from '../content/settings/home.json';

// Links must be https (no javascript:, no plain http). Money links may only
// point at WeeCycle's own donation hosts, so a bad edit fails the build.
const url = z.string().url().refine((v) => v.startsWith('https://'), 'Links must start with https://');
const DONATION_HOSTS = ['secure.qgiv.com', 'weecycle.org', 'www.weecycle.org'];
const donationUrl = url.refine((v) => {
  const h = new URL(v).hostname;
  return DONATION_HOSTS.includes(h) || h.endsWith('.bloomerang.co');
}, `Donation links must go to ${DONATION_HOSTS.join(', ')} or *.bloomerang.co`);
const optionalUrl = z.union([z.literal(''), url]).default('');
const place = z.object({ name: z.string(), place: z.string().default(''), address: z.string(), note: z.string().default(''), url: optionalUrl });

export const site = z.object({
  name: z.string(), tagline: z.string(), description: z.string(),
  address: z.object({ street: z.string(), city: z.string(), region: z.string(), postalCode: z.string() }),
  mapUrl: url, phone: z.string(), email: z.string(),
  donateUrl: donationUrl, monthlyUrl: donationUrl, yearEndUrl: donationUrl, volunteerUrl: url, familyShiftUrl: url, gearDriveUrl: url,
  amazonRegistryUrl: url, shopUrl: url, partnerLoginUrl: url,
  social: z.object({ facebook: url, instagram: url, linkedin: url }),
}).parse(siteRaw);

export const campaign = z.object({
  enabled: z.boolean(), eyebrow: z.string(), title: z.string(), body: z.string(), deadline: z.string().default(''),
  primaryLabel: z.string(), primaryUrl: donationUrl,
  pillars: z.array(z.object({ title: z.string(), body: z.string(), image: z.string() })),
}).parse(campaignRaw);

export const impact = z.object({
  homeYear: z.string(), homeTitle: z.string(),
  homeStats: z.array(z.object({ value: z.number(), label: z.string() })),
  homeNote: z.string().default(''),
  years: z.array(z.object({ year: z.string(), diapers: z.number(), children: z.number(), gearPounds: z.number(), carSeats: z.number(), reportUrl: z.string().default('') })),
  childrenNote: z.string().default(''),
}).parse(impactRaw);

export const gear = z.object({
  intro: z.string(), condition: z.string(),
  hours: z.array(z.object({ day: z.string(), time: z.string() })),
  saturdays: z.array(z.object({ date: z.string(), time: z.string() })),
  closureNote: z.string().default(''), directions: z.string(), pickupNote: z.string(),
  mostNeeded: z.array(z.string()), accepted: z.array(z.string()), notAccepted: z.array(z.string()), notAcceptedNote: z.string().default(''),
  checklist: z.array(z.object({ q: z.string(), a: z.string() })),
  diaperDropoffs: z.array(place), carSeatDropoffs: z.array(place),
}).parse(gearRaw);

export const village = z.object({
  title: z.string(), intro: z.string(),
  tiers: z.array(z.object({ amount: z.number(), body: z.string() })),
  howItWorks: z.array(z.object({ title: z.string(), body: z.string() })),
}).parse(villageRaw);

export const help = z.object({
  intro: z.string(), distributionIntro: z.string(), partnersIntro: z.string(),
  needToKnow: z.array(z.string()), faq: z.array(z.object({ q: z.string(), a: z.string() })),
}).parse(helpRaw);

export const team = z.object({
  staff: z.array(z.object({ name: z.string(), role: z.string(), photo: z.string().default('') })),
  board: z.array(z.string()),
}).parse(teamRaw);

// Home page copy (CMS: Site settings → Home page).
const line = z.string().min(1);
const titled = z.object({ title: line, text: line });
export const home = z.object({
  heroLine1: line, heroUnderlined: line, heroLine2End: z.string().default(''), heroLine3: line, heroIntro: line,
  helpDoor: titled, involvedDoor: titled, distributionsTitle: line,
  journey: z.object({ collect: titled, clean: titled, partner: titled, distribute: titled }),
  villageTitle: line, villageIntro: line,
}).parse(homeRaw);

export const fmt = (n: number) => n.toLocaleString('en-US');
export const phoneHref = (p: string) => 'tel:+1' + p.replace(/\D/g, '');
