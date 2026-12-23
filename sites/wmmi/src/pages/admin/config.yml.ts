// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. The dated events, exhibits, people, and news
// match src/content.config.ts. The fields for the settings files are read from
// the JSON files themselves, so a page never holds words the editor cannot reach.
// scripts/check-cms.mjs stops the build when the two drift apart.
// The output is JSON, which is also valid YAML.
import type { APIRoute } from 'astro';
import { AUTH_PATH } from '../../lib/oauth';
import hosts from '../../lib/link-hosts.json' with { type: 'json' };

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;
type Field = Record<string, unknown>;
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const load = (files: Record<string, unknown>) => Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.json$/g, ''), v as { [k: string]: Json }]));
const settings = load(import.meta.glob('../../content/settings/*.json', { eager: true, import: 'default' }));

const quote = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PHONE = ['^\\([0-9]{3}\\) [0-9]{3}-[0-9]{4}$', 'Write it like (719) 488-0880'];
const MAIL = ['^[A-Za-z0-9._-]+@wmmi\\.org$', 'Use an address at wmmi.org'];
const DATE = ['^[0-9]{4}-[0-9]{2}-[0-9]{2}$', 'Write a date like 2027-02-09'];
const PAGE = ['^(/|/[a-z0-9-]+/|/[a-z0-9-]+/[a-z0-9-]+\\.html|/[a-z0-9-]+\\.html)(#[a-z0-9-]+)?$', 'A page on this site, like /plan-your-visit/ or /education/steam-camp.html'];
const FH = [`^https://fareharbor\\.com/(embeds/book/)?wmmi/items/(${hosts.fareharborItems.join('|')})/(calendar/)?(\\?full-items=yes&flow=(no|\\d+))?$`, 'One of the FareHarbor items in src/lib/link-hosts.json. A new item needs a code review.'];
const ALT = 'What the photo shows, for people who cannot see it';

// What some settings fields are called in the editor. Any other key is spelled out
// from its name (photoAlt becomes "Photo alt").
const NAMES: Record<string, string> = {
  name: 'Name', short: 'Short name', description: 'One or two sentences for search engines', heading: 'Heading', subheading: 'Smaller heading', text: 'Text', texts: 'Paragraphs',
  street: 'Street', city: 'City', region: 'State', zip: 'ZIP', map: 'Map link', phone: 'Phone', email: 'Email', label: 'Words on the link', href: 'Where it goes', photo: 'Photo', photoAlt: ALT,
  hours: 'Hours', regular: 'Regular hours (the line under the header, the footer, and Plan Your Visit)', line: 'The hours line ({hours} and {street} fill in)', holidayLabel: 'Words on the holiday hours link',
  links: 'Outside links', tickets: 'Museum Tickets (FareHarbor)', donateOnline: 'Donate online (FareHarbor)', membership: 'Become a Member (FareHarbor)', reynoldsTour: 'Reynolds House Tour (FareHarbor)',
  homeschool: 'Homeschool Days (FareHarbor)', steamCamp: 'STEAM Camp (FareHarbor)', lecture: 'Lecture Series (FareHarbor)', newsletter: 'Mailing list sign-up', catalogue: 'Library catalogue',
  facebook: 'Facebook', instagram: 'Instagram', x: 'Twitter', linkedin: 'LinkedIn', footer: 'Footer', title: 'Page title (the browser tab and search engines)', lede: 'First paragraph',
  items: 'Items', rows: 'Rows', price: 'Price', who: 'Who', button: 'Button',
};
const spell = (k: string) => k.replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m) => m.toLowerCase());
const call = (key: string) => NAMES[key] ?? spell(key);

/** The editor's field for one settings value, from the value itself. */
function field(name: string, all: Json[], whole: boolean, at: string): Field {
  const v = all[0];
  const base = { name, required: whole };
  const label = call(name);
  if (typeof v === 'boolean') return { name, label, widget: 'boolean', required: false, default: false };
  if (typeof v === 'number') return { ...base, label, widget: 'number', value_type: 'int' };
  if (typeof v === 'string') {
    if (at === 'site.links' && v.startsWith('https://fareharbor.com/')) return { ...base, label, widget: 'string', pattern: FH };
    if (at === 'site.links') return { ...base, label, widget: 'string', pattern: ['^https?://[^\\s]+$', 'A full address on a site listed in src/lib/link-hosts.json'] };
    if (name === 'phone') return { ...base, label, widget: 'string', pattern: PHONE };
    if (name === 'email') return { ...base, label, widget: 'string', pattern: MAIL };
    // Admission and membership prices: a dollar amount or "Free" (security review S9, src/lib/prices.ts).
    if (name === 'price') return { ...base, label, widget: 'string', pattern: ['^(Free|\\$(0|[1-9][0-9]{0,3})(\\.[0-9]{2})?)$', 'A dollar amount like $14 or $12.50, or Free'] };
    if (name === 'href' && v.startsWith('/')) return { ...base, label, widget: 'string', pattern: PAGE };
    if (name === 'photo' || name.endsWith('Photo')) return { ...base, label, widget: 'image', choose_url: false };
    return { ...base, label, widget: all.some((x) => String(x).length > 90) ? 'text' : 'string' };
  }
  if (Array.isArray(v)) {
    const items = (all as Json[][]).flat();
    if (!items.length) throw new Error(`${at}.${name} is an empty list, so the editor cannot tell what belongs in it`);
    if (typeof items[0] === 'string') return { ...base, label, widget: 'list', field: { name: 'line', label: 'Text', widget: items.some((x) => String(x).length > 90) ? 'text' : 'string' } };
    const inside = fields(items as { [k: string]: Json }[], `${at}.${name}`);
    const first = ['label', 'name', 'heading', 'title', 'text'].find((k) => inside.some((f) => f.name === k));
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
  // Elf Days repo. WMMI sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/wmmi-site');
  const branch = env('CMS_BRANCH', 'main');
  const p = env('CMS_PATH_PREFIX', '').replace(/^\/+/, '').replace(/\/?$/, '/').replace(/^\/$/, '');
  const base = (site?.origin ?? 'http://localhost:4321').replace(/\/$/, '');
  const c = `${p}src/content`;
  const text = (name: string, label: string, more: Field = {}): Field => ({ name, label, widget: 'string', ...more });
  const maybe = (name: string, label: string, more: Field = {}): Field => text(name, label, { required: false, ...more });
  const num = (name: string, label: string): Field => ({ name, label, widget: 'number', value_type: 'int' });
  const img = (name: string, label: string): Field => ({ name, label, widget: 'image', required: false, choose_url: false });
  const folder = { create: true, extension: 'json', format: 'json', slug: '{{slug}}', editor: { preview: false } };
  const SETTING_LABELS: Record<string, string> = {
    site: 'Address, phone, hours, outside links, and the footer', home: 'Home page', visit: 'Plan your visit: admission, hours, tours, and location',
    pages: 'Inner pages: headings and words', education: 'Education: field trips, camps, homeschool days, and outreach', involved: 'Get involved: donations, membership, volunteering, and sponsors',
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
        name: 'events', label: 'Dates: holiday hours, closures, camps, homeschool days, lectures, and events', label_singular: 'Date', folder: `${c}/events`, identifier_field: 'title', ...folder,
        description: 'One dated row. It leaves every page by itself after its last day (Denver time), with no rebuild. When a list runs out, the page says so.',
        summary: '{{date}} {{kind}}: {{title}}', sortable_fields: ['date', 'kind', 'title'],
        fields: [
          text('title', 'Title, as the calendar gives it'),
          { name: 'kind', label: 'What it is', widget: 'select', options: [
            { label: 'Holiday hours row', value: 'holiday' }, { label: 'Museum closed', value: 'closure' }, { label: 'STEAM Camp', value: 'camp' }, { label: 'Homeschool Day', value: 'homeschool' },
            { label: 'Lecture Series', value: 'lecture' }, { label: 'Super Saturday', value: 'saturday' }, { label: 'Pumpkin Patch', value: 'patch' }, { label: 'Special event', value: 'special' }] },
          text('date', 'First day (2027-02-09)', { pattern: DATE }), maybe('end', 'Last day, if more than one (2027-02-13)', { pattern: ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', DATE[1]] }),
          maybe('time', 'Time (9:00 am to 12:00 pm)'), maybe('text', 'About it', { widget: 'text' }),
          { name: 'link', label: 'Booking link (a camp: steamCamp; a Homeschool Day: homeschool; a lecture: lecture; the pumpkin patch: pumpkinPatch; nothing else books)', widget: 'select', required: false, options: ['steamCamp', 'homeschool', 'lecture', 'pumpkinPatch'] },
        ],
      },
      {
        name: 'exhibits', label: 'Exhibits and campus', label_singular: 'Exhibit', folder: `${c}/exhibits`, identifier_field: 'name', ...folder,
        description: 'One exhibit or campus machine on Exhibits and Historic Campus.',
        summary: '{{place}}: {{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), { name: 'place', label: 'Where', widget: 'select', options: [{ label: 'Indoor Exhibits', value: 'indoor' }, { label: 'Outdoor Exhibits', value: 'outdoor' }] },
          maybe('text', 'About it', { widget: 'text' }), img('photo', 'Photo'), maybe('photoAlt', ALT), num('order', 'Order (lower numbers first)'),
        ],
      },
      {
        name: 'people', label: 'Board of Trustees and Team', label_singular: 'Person', folder: `${c}/people`, identifier_field: 'name', ...folder,
        description: 'One person on Board of Trustees or Team. Name people only as WMMI names them.',
        summary: '{{group}}: {{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), maybe('role', 'Role'),
          { name: 'group', label: 'Group', widget: 'select', options: [{ label: 'Board of Trustees', value: 'board' }, { label: 'Team', value: 'team' }] },
          { name: 'emails', label: 'Emails', widget: 'list', required: false, field: { name: 'email', label: 'Email', widget: 'string', pattern: MAIL } },
          img('photo', 'Portrait'), { name: 'bio', label: 'About them (one paragraph each)', widget: 'list', required: false, field: { name: 'line', label: 'Paragraph', widget: 'text' } },
          maybe('funFact', 'Fun fact', { widget: 'text' }), num('order', 'Order in its group (lower numbers first)'),
        ],
      },
      {
        name: 'news', label: 'Media and Press links', label_singular: 'Link', folder: `${c}/news`, identifier_field: 'title', ...folder,
        description: 'One article on Media and Press.',
        summary: '{{title}}', sortable_fields: ['order', 'title'],
        fields: [text('title', 'Title'), maybe('text', 'Text', { widget: 'text' }), text('link', 'Link (a host listed in src/lib/link-hosts.json)', { pattern: ['^https://[^\\s]+$', 'A full https address'] }), maybe('date', 'Date (2024-04-05)', { pattern: ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', DATE[1]] }), num('order', 'Order (lower numbers first)')],
      },
      { name: 'settings', label: 'Settings: address, hours, admission, home page, and page words', editor: { preview: false }, files: Object.keys(settings).sort().map((n) => ({ name: n, label: SETTING_LABELS[n] ?? spell(n), file: `${c}/settings/${n}.json`, fields: fields([settings[n]], n) })) },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
