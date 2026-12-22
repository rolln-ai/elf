// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. The refurbished bikes, dated rows, people,
// and jobs match src/content.config.ts. The fields for the settings files are
// read from the JSON files themselves, so a page never holds words the editor
// cannot reach; the names below say what each field is.
// scripts/check-cms.mjs stops the build when the two drift apart.
// The output is JSON, which is also valid YAML.
import type { APIRoute } from 'astro';
import { pinned, documents } from '../../lib/links';
import { AUTH_PATH } from '../../lib/oauth';

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;
type Field = Record<string, unknown>;
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const load = (files: Record<string, unknown>) => Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.json$/g, ''), v as { [k: string]: Json }]));
const settings = load(import.meta.glob('../../content/settings/*.json', { eager: true, import: 'default' }));

const quote = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (url: string) => [`^${quote(url)}$`, `This link is pinned to ${url}. A change needs a code review (src/lib/link-hosts.json).`];
const PHONE = ['^\\([0-9]{3}\\) [0-9]{3}-[0-9]{4}$', 'Write it like (720) 403-8757'];
const MAIL = ['^[a-z0-9._-]+@bikestogether\\.org$', 'Use an address at bikestogether.org'];
const STAMP = ['^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}$', 'Write a Denver date and time like 2027-01-20T23:59'];
const DATE = ['^[0-9]{4}-[0-9]{2}-[0-9]{2}$', 'Write a date like 2027-01-20'];
const DOC = [`^(${documents.map(quote).join('|')})$`, 'One of the PDFs listed in src/lib/link-hosts.json. A new one needs a code review, and a tax filing is never one.'];
const ALT = 'What the photo shows, for people who cannot see it';

// What each settings field is called in the editor. A name that ends in Heading,
// Text, Label, Link, or Alt is built from the part before it.
const NAMES: Record<string, string> = {
  name: 'Name', description: 'One or two sentences for search engines', heading: 'Heading', text: 'Text', lede: 'First paragraph', intro: 'Introduction', note: 'Note',
  address: 'Address (as Contact gives it)', street: 'Street', city: 'City', region: 'State', zip: 'ZIP', phone: 'Phone', email: 'Email',
  move: 'The move line (top of every page)', line: 'The line, word for word', reopens: 'Reopening date (a Denver date like 2027-01-20): the move line, the reopening lines, and /move\'s closure details show it, and all hide after that day', until: 'Shown until (Denver time, 2027-01-20T23:59): it hides after this with no rebuild', linkLabel: 'Words on its link',
  hours: 'Hours (footer and Contact)', rows: 'Rows (empty: the reopening line shows instead)', label: 'Label', show: 'Show it',
  links: 'Outside links', donate: 'Donate on Colorado Gives (pinned: a change needs a code review)', newsletter: 'Newsletter sign-up (the live site)', instagram: 'Instagram', facebook: 'Facebook', bikeStreets: 'Bike Streets listing', voucher: 'Class gift voucher in the store',
  documents: 'PDFs on bikestogether.org', booklet: "'New Hub' Campaign Booklet", impacts: 'Impact sheet', highlights: 'Highlights', job: 'Job description',
  footer: 'Footer', follow: 'Follow us', copyright: 'Copyright line', headingWithoutHours: 'Heading while no hours are posted (no "hours" in it)',
  titleLines: 'Headline lines (a " +" at the end draws a pink plus)', photoAlt: ALT, repair: 'Learn + Repair', bike: 'Get a bike', button: 'Button words', link: 'Link words',
  classes: 'Classes + Events', mechanics: 'Mechanics Classes', gem: 'GEM', clinics: 'Community Events', hub: 'The new hub', give: 'Donate Bikes and Volunteering', volunteer: 'Volunteering',
  service: 'Professional service', appointments: 'Appointments', schedule: 'Old appointment times (off while the shop is closed)', lines: 'Lines', closing: 'Closing', ebike: 'E-bike line', questions: 'Questions', contact: 'Contact',
  packages: 'Tune-up packages', price: 'Price', includes: 'Includes', alacarte: 'A la carte', assessment: 'Assessment',
  classesNotice: 'Classes notice', after: 'Text after it', gemNotice: 'GEM notice', gemWhenWhere: 'GEM When + Where (old shop; off while closed)',
  notice: 'Applications closed notice (switch off when they open)', does: 'What volunteers do', benefits: 'Benefits', applied: 'Already applied',
  support: 'Support', match: 'Match line', majorGifts: 'Major gifts contact', lead: 'Lead-in', club: 'New Hub Club (hides after its date)',
  // Inner pages (pages.json)
  shopService: 'Bike Shop (/shop-service)', shop: 'Get a bike (/shop)', parts: 'Bike parts (/bike-parts)', donateBike: 'Donate a bike (/donate-a-bike)', learn: 'Classes + Events (/learn)',
  joinUs: 'Get Involved! (/join-us)', about: 'Our Story + DNA (/about)', staff: 'Staff + Board (/staff-board)', work: 'Work with us (/work-with-us)',
  title: 'Page title (the browser tab, search engines, and the big heading)', href: 'Where it goes (/page)', options: 'Bike options', refurb: 'Refurbished bikes', asIs: "'As-Is' bikes", noCost: 'The Learn + Repair line',
  bikes: 'The refurbished bike list', newText: 'New parts', usedText: 'Used parts', together: 'Sign-off', tidy: 'Shop manners', bins: 'Parts bins photo', rack: 'The green bike rack line (old shop; off while closed)', funds: 'Donate Funds',
  upcoming: 'Upcoming classes', dates: 'Dates', datesNote: 'Note under the dates', curriculum: 'Course curriculum', student: 'Class photo', logistics: 'Logistics', scholarships: 'Scholarships', quote: 'Quote, word for word', quoteBy: 'Who said it, as the site gives it', more: 'More questions',
  mean: 'What GEM means', nights: 'GEM Nights', calendar: 'Clinic calendar', prioritize: 'We prioritize', priorities: 'Priorities', reach: 'How to reach us',
  reasons: 'Reasons to give', gift: 'Make a financial gift', mailing: 'Mailing address, as /donate gives it', mailingLabel: 'Mailing address label', unrestricted: 'Unrestricted gifts', talk: 'Talk more',
  limited: 'Limited offerings', repairs: 'Quick Repairs', donations: 'Bike donations', help: 'We would love your help',
  band: 'Class photo band', who: 'Who we are', vision: 'Our Vision', goal: 'Our Goal', do: 'What we do', dna: 'Our DNA', story: 'Our Story', history: 'Scrapbook photo', impact: 'Impact + Media figures, word for word, in sentences', impactLinks: 'Impact PDFs', press: 'Press', date: 'Date', pressLabel: 'Words on each press link',
  board: 'Board', repairWhen: 'Old appointment day (off while closed)', closures: 'Closures', streets: 'Bike Streets line (points at the old shop; off)', streetsShow: 'Show the Bike Streets line', kicker: 'The small heading above', showPrices: 'Show the refurbished bikes\' prices on /shop (off while the list is a snapshot)', location: 'Location', buy: 'Words on the store link',
};
const PART: Record<string, string> = { Heading: 'heading', Text: 'text', Alt: ALT.toLowerCase(), Link: 'link', Label: 'words on the link', Lede: 'first paragraph', Intro: 'introduction' };
function call(key: string): string {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const m = /^(.+?)(Heading|Text|Alt|Link|Label|Lede|Intro)$/.exec(key);
  if (m && Object.hasOwn(NAMES, m[1])) return `${NAMES[m[1]].replace(/ \(.*\)$/, '')}: ${PART[m[2]]}`;
  if (m && Object.hasOwn(NAMES, `${m[1]}_`)) return `${NAMES[`${m[1]}_`]}: ${PART[m[2]]}`;
  throw new Error(`src/pages/admin/config.yml.ts has no name for the field "${key}"`);
}

/** The editor's field for one settings value, from the value itself. */
function field(name: string, all: Json[], whole: boolean, at: string): Field {
  const v = all[0];
  const base = { name, required: whole };
  const label = call(name);
  if (typeof v === 'boolean') return { name, label, widget: 'boolean', required: false, default: false };
  if (typeof v === 'number') return { ...base, label, widget: 'number', value_type: 'int' };
  if (typeof v === 'string') {
    if (at === 'site.links' && Object.hasOwn(pinned, name)) return { ...base, label, widget: 'string', pattern: exact(pinned[name as keyof typeof pinned]) };
    if (at === 'site.links') return { ...base, label, widget: 'string', pattern: ['^https://[^\\s]+$', 'A full https address on a site listed in src/lib/link-hosts.json'] };
    if (at === 'site.documents') return { ...base, label, widget: 'string', pattern: DOC };
    if (name === 'until') return { ...base, label, widget: 'string', pattern: STAMP };
    if (name === 'reopens') return { ...base, label, widget: 'string', pattern: DATE };
    if (name === 'phone') return { ...base, label, widget: 'string', pattern: PHONE };
    if (name === 'email') return { ...base, label, widget: 'string', pattern: MAIL };
    return { ...base, label, widget: all.some((x) => String(x).length > 90) ? 'text' : 'string' };
  }
  if (Array.isArray(v)) {
    const items = (all as Json[][]).flat();
    // An empty list (the new shop's hours before they are posted) gets rows of a label and its text.
    if (!items.length && at === 'site.hours') return { ...base, required: false, label, widget: 'list', collapsed: true, summary: '{{label}}', fields: [{ name: 'label', label: 'Days', widget: 'string' }, { name: 'text', label: 'Hours', widget: 'string' }] };
    if (!items.length) throw new Error(`${at}.${name} is an empty list, so the editor cannot tell what belongs in it`);
    if (typeof items[0] === 'string') return { ...base, label, widget: 'list', field: { name: 'line', label: 'Text', widget: items.some((x) => String(x).length > 90) ? 'text' : 'string' } };
    const inside = fields(items as { [k: string]: Json }[], `${at}.${name}`);
    const first = ['label', 'name', 'heading', 'text'].find((k) => inside.some((f) => f.name === k));
    return { ...base, label, widget: 'list', collapsed: true, ...(first ? { summary: `{{${first}}}` } : {}), fields: inside };
  }
  return { ...base, label, widget: 'object', collapsed: true, fields: fields(all as { [k: string]: Json }[], `${at}.${name}`) };
}
const fields = (entries: { [k: string]: Json }[], at: string): Field[] =>
  [...new Set(entries.flatMap((e) => Object.keys(e)))].filter((k) => !k.startsWith('_')).map((k) => {
    const has = entries.filter((e) => k in e).map((e) => e[k]);
    return field(k, has, has.length === entries.length && !has.some((x) => x === ''), at);
  });

export const GET: APIRoute = async ({ site }) => {
  // Placeholder on purpose: the demo must never point the CMS at the shared
  // Elf Days repo. Bikes Together sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/bikestogether-site');
  const branch = env('CMS_BRANCH', 'main');
  const p = env('CMS_PATH_PREFIX', '').replace(/^\/+/, '').replace(/\/?$/, '/').replace(/^\/$/, '');
  const base = (site?.origin ?? 'http://localhost:4321').replace(/\/$/, '');
  const c = `${p}src/content`;
  const text = (name: string, label: string, more: Field = {}): Field => ({ name, label, widget: 'string', ...more });
  const maybe = (name: string, label: string, more: Field = {}): Field => text(name, label, { required: false, ...more });
  const flag = (name: string, label: string): Field => ({ name, label, widget: 'boolean', default: false, required: false });
  const num = (name: string, label: string): Field => ({ name, label, widget: 'number', value_type: 'int' });
  const folder = { create: true, extension: 'json', format: 'json', slug: '{{slug}}', editor: { preview: false } };
  const SETTING_LABELS: Record<string, string> = {
    site: 'Contacts, the move line, hours, outside links, PDFs, and the footer', home: 'Home page', services: 'Service your bike: Learn + Repair, professional service, and prices',
    programs: 'Classes and GEM notices', volunteer: 'Volunteer: the closed notice and what volunteers do', campaign: 'Move + campaign: the booklet, the match, and the New Hub Club',
  };

  const config = {
    backend: { name: 'github', repo, branch, base_url: base, auth_endpoint: AUTH_PATH.slice(1) },
    publish_mode: 'editorial_workflow',
    ...(process.env.VERCEL ? {} : { local_backend: true }),
    site_url: base,
    display_url: base,
    logo_url: '/icon-512.png',
    media_folder: `${p}src/assets/photos`,
    public_folder: '/photos',
    collections: [
      {
        name: 'bikes', label: 'Refurbished bikes', label_singular: 'Bike', folder: `${c}/bikes`, identifier_field: 'name', ...folder,
        description: 'Available Refurb Bikes on /shop. Inventory changes daily: switch "Sold" on to take a bike off the page (it leaves at the next build, about a minute after you publish).',
        summary: '{{category}}: {{name}} {{price}}', sortable_fields: ['order', 'name', 'category'],
        fields: [
          text('name', 'Name, as the tag gives it'), maybe('size', 'Size (54cm, Medium)'),
          { name: 'category', label: 'Category', widget: 'select', options: ['Hybrid + Commuter', 'Drop Bar Road Bikes', 'Flat Bar Road Bikes', 'Mountain Bikes'] },
          maybe('price', 'Price ($550)', { pattern: ['^(\\$[0-9][0-9,]*)?$', 'Write a price like $550, or leave it empty'] }), maybe('note', 'Note'),
          { name: 'photo', label: 'Photo', widget: 'image', choose_url: false, media_folder: `/${p}src/assets/bikes`, public_folder: '/bikes' }, text('photoAlt', ALT),
          flag('sold', 'Sold (takes it off the page)'), num('order', 'Order (lower numbers first)'),
        ],
      },
      {
        name: 'dates', label: 'Dates: classes, GEM, clinics, Quick Repairs, and drop-off days', label_singular: 'Date', folder: `${c}/dates`, identifier_field: 'label', ...folder,
        description: 'One dated line. It leaves every page by itself after its "Shown until" time (Denver), with no rebuild. When a list runs out, the page says so.',
        summary: '{{kind}}: {{label}}', sortable_fields: ['until', 'kind'],
        fields: [
          { name: 'kind', label: 'What it is', widget: 'select', options: [{ label: 'Class start date (Mechanics Classes)', value: 'class' }, { label: 'GEM Night', value: 'gem' }, { label: 'Community clinic', value: 'clinic' }, { label: 'Quick Repairs day (move page)', value: 'repair' }, { label: 'Bike drop-off days (move page)', value: 'dropoff' }] },
          text('label', 'The line, as it should read'), text('until', 'Shown until (Denver time, 2027-01-14T16:00)', { pattern: STAMP }), num('order', 'Order (lower numbers first)'),
        ],
      },
      {
        name: 'people', label: 'Staff + Board', label_singular: 'Person', folder: `${c}/people`, identifier_field: 'name', ...folder,
        description: 'One person on /staff-board. Name people only as Bikes Together names them. Board members have no photos.',
        summary: '{{group}}: {{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), text('role', 'Role'), maybe('pronouns', 'Pronouns (she/her)', { pattern: ['^([a-z]+/[a-z]+)?$', 'Write pronouns like she/her, or leave it empty'] }),
          { name: 'group', label: 'Group', widget: 'select', options: [{ label: 'Staff', value: 'staff' }, { label: 'Board', value: 'board' }] },
          num('order', 'Order in its group (lower numbers first)'), maybe('email', 'Email', { pattern: ['^([a-z0-9._-]+@bikestogether\\.org)?$', 'Use an address at bikestogether.org, or leave it empty'] }),
          { name: 'photo', label: 'Photo', widget: 'image', required: false, choose_url: false }, maybe('photoAlt', ALT),
        ],
      },
      {
        name: 'jobs', label: 'Jobs', label_singular: 'Job', folder: `${c}/jobs`, identifier_field: 'title', ...folder,
        description: 'One opening on /work-with-us. Switch "Open" off to take it down.',
        summary: '{{title}}', sortable_fields: ['order', 'title'],
        fields: [
          text('title', 'Title'), maybe('hours', 'Hours ((PT or FT))'), flag('open', 'Open'), text('text', 'About the job', { widget: 'text' }),
          maybe('descriptionLabel', 'Words on the job description link'), maybe('description', 'Job description PDF', { pattern: [`^(${documents.map(quote).join('|')})?$`, DOC[1]] }), num('order', 'Order (lower numbers first)'),
        ],
      },
      { name: 'settings', label: 'Settings: contacts, the move, home page, service prices, notices, and the campaign', editor: { preview: false }, files: Object.keys(settings).sort().map((n) => ({ name: n, label: SETTING_LABELS[n] ?? n, file: `${c}/settings/${n}.json`, fields: fields([settings[n]], n) })) },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
