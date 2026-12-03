// The CMS-edited settings (src/content/settings/*.json), validated at build
// time (security review, finding 2). A bad edit fails the build instead of
// shipping a broken or hostile link.
import { z } from 'astro/zod';
import siteJson from '../content/settings/site.json';
import hoursJson from '../content/settings/hours.json';
import homeJson from '../content/settings/home.json';
import donateJson from '../content/settings/donate.json';

// https, a site path, tel: or mailto:. Nothing else.
const link = z.string().refine((s) => /^https:\/\/[^\s]+$/.test(s) || /^\/(?!\/)\S*$/.test(s) || /^(tel|mailto|sms):[^\s]+$/.test(s), { message: 'Links must be https://, a site path like /donate/, tel:, mailto: or sms:' });
const optLink = z.union([z.literal(''), link]);
// Processor and form links may only point at EFAA's known services.
const PROCESSORS = [/(^|\.)jotform\.com$/, /^host\.nxt\.blackbaud\.com$/, /^efaa\.us6\.list-manage\.com$/, /^www\.volgistics\.com$/, /^docs\.google\.com$/, /^www\.coloradogives\.org$/];
const processor = z.string().url().refine((s) => s.startsWith('https://') && PROCESSORS.some((r) => r.test(new URL(s).hostname)), { message: 'Form and processor links must be https on an allowed host (jotform.com, host.nxt.blackbaud.com, efaa.us6.list-manage.com, www.volgistics.com, docs.google.com, www.coloradogives.org)' });
export const bbForm = z.object({
  kind: z.enum(['donor', 'registration']),
  env: z.string().regex(/^p-[A-Za-z0-9_-]+$/, 'Blackbaud environment ids look like p-xxxx'),
  id: z.string().uuid('Blackbaud form ids are UUIDs'),
  svc: z.enum(['tcs', 'renxt']).optional(),
});
const date = z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]);

const siteSchema = z
  .object({
    name: z.string(),
    short: z.string(),
    mission: z.string(),
    phone: z.string(),
    mountainPhone: z.string(),
    donationsPhone: z.string(),
    email: z.string().email(),
    donationsEmail: z.string().email(),
    volunteerEmail: z.string().email(),
    foodBankEmail: z.string().email(),
    address: z.object({ street: z.string(), city: z.string(), region: z.string(), postalCode: z.string(), directions: z.string(), directionsEs: z.string(), mapUrl: link }).passthrough(),
    ein: z.string(),
    serviceArea: z.string(),
    serviceAreaEs: z.string(),
    links: z
      .object({
        helpRequestForm: processor,
        foodBankReservation: processor,
        foodDonationForm: processor,
        volunteerApplication: processor,
        volunteerLogin: processor,
        digitalNavigatorBooking: processor,
        coloradoGives: processor,
        textAlerts: link,
      })
      .catchall(link),
    mailchimp: z.object({ action: processor, honeypot: z.string().regex(/^b_[a-f0-9]+_[a-f0-9]+$/) }).passthrough(),
    social: z.record(link),
  })
  .passthrough();

const hoursSchema = z
  .object({
    office: z.array(z.object({ label: z.string(), labelEs: z.string(), days: z.string(), daysEs: z.string(), hours: z.string() })),
    foodBank: z.array(z.object({ day: z.string(), dayEs: z.string(), hours: z.string() })).length(5),
    alert: z.object({ enabled: z.boolean(), message: z.string(), messageEs: z.string(), until: date }).passthrough(),
  })
  .passthrough();

const homeSchema = z
  .object({
    leadStory: z.string(),
    secondStory: z.string(),
    intro: z.string(),
    doors: z.array(z.object({ key: z.string(), label: z.string(), text: z.string(), url: link, cta: z.string() })).length(3),
    figures: z.array(z.object({ value: z.string(), lead: z.string(), rest: z.string() })).min(1),
    figuresTitle: z.string(),
    figuresSentence: z.string(),
    figuresSource: z.string(),
    figuresSourceUrl: link,
  })
  .passthrough();

const rung = z.object({ amount: z.number().int().positive(), recommended: z.boolean().optional(), impact: z.string().optional() });
const donateSchema = z
  .object({
    headline: z.string(),
    intro: z.string(),
    monthly: z.object({ label: z.string(), title: z.string(), form: bbForm, story: z.string() }).passthrough(),
    once: z.object({ label: z.string(), title: z.string(), form: bbForm }).passthrough(),
    ladder: z.object({ monthly: z.array(rung).min(1), once: z.array(rung).min(1) }),
    match: z.object({ enabled: z.boolean(), until: date, title: z.string(), text: z.string(), linkLabel: z.string(), url: optLink, note: z.string().optional() }).passthrough(),
    hctc: z.object({ rate: z.number(), minimum: z.number(), page: link }).passthrough(),
    proof: z.object({ url: link }).passthrough(),
    otherWays: z.array(z.object({ label: z.string(), text: z.string(), url: optLink })),
  })
  .passthrough();

const check = <T>(schema: z.ZodType<T>, data: unknown, file: string): T => {
  const r = schema.safeParse(data);
  if (!r.success) throw new Error(`src/content/settings/${file} is invalid:\n` + r.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n'));
  return r.data;
};

export const site = check(siteSchema, siteJson, 'site.json') as typeof siteJson;
export const hours = check(hoursSchema, hoursJson, 'hours.json') as typeof hoursJson;
export const home = check(homeSchema, homeJson, 'home.json') as typeof homeJson;
export const donate = check(donateSchema, donateJson, 'donate.json') as typeof donateJson;

export const tel = (p: string) => 'tel:+1' + p.replace(/\D/g, '');
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

// "Today" in Denver, as YYYY-MM-DD, for date-limited notices (the closure
// notice and the match). public/js/site.js re-checks in the browser so an
// older build never shows an expired notice.
export const denverToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
export const isCurrent = (until?: string) => !until || denverToday() <= until;
