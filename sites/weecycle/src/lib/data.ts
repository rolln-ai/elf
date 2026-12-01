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

const url = z.string();
const place = z.object({ name: z.string(), place: z.string().default(''), address: z.string(), note: z.string().default(''), url: z.string().default('') });

export const site = z.object({
  name: z.string(), tagline: z.string(), description: z.string(),
  address: z.object({ street: z.string(), city: z.string(), region: z.string(), postalCode: z.string() }),
  mapUrl: url, phone: z.string(), email: z.string(),
  donateUrl: url, monthlyUrl: url, yearEndUrl: url, volunteerUrl: url, familyShiftUrl: url, gearDriveUrl: url,
  donationReceiptUrl: url, carSeatFormUrl: url, amazonRegistryUrl: url, shopUrl: url, partnerLoginUrl: url,
  newsletterUrl: z.string().default(''),
  social: z.object({ facebook: url, instagram: url, linkedin: url }),
}).parse(siteRaw);

export const campaign = z.object({
  enabled: z.boolean(), eyebrow: z.string(), title: z.string(), body: z.string(), deadline: z.string().default(''),
  primaryLabel: z.string(), primaryUrl: url,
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

export const fmt = (n: number) => n.toLocaleString('en-US');
export const phoneHref = (p: string) => 'tel:+1' + p.replace(/\D/g, '');
