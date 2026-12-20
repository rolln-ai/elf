// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. Properties, posts, events, programs,
// volunteer roles, and pages match src/content.config.ts. The fields for the
// settings files are read from the JSON files themselves, so a page never holds
// words the editor cannot reach; the names below say what each field is.
// scripts/check-cms.mjs stops the build when the two drift apart.
// The output is JSON, which is also valid YAML.
import type { APIRoute } from 'astro';
import { pinned, fixed } from '../../lib/links';

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;
type Field = Record<string, unknown>;
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const load = (files: Record<string, unknown>) => Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.json$/g, ''), v as { [k: string]: Json }]));
const settings = load(import.meta.glob('../../content/settings/*.json', { eager: true, import: 'default' }));

const quote = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (url: string) => [`^${quote(url)}$`, `This link is pinned to ${url}. A change needs a code review (src/lib/link-hosts.json).`];
const PHONE = ['^[0-9]{3}-[0-9]{3}-[0-9]{4}$', 'Write it like 719-475-1422'];
const MAYBE_PHONE = ['^([0-9]{3}-[0-9]{3}-[0-9]{4})?$', 'Write it like 719-475-1422, or leave it empty'];
const MAIL = ['^[A-Za-z0-9._%+-]+@greccio\\.org$', 'Use an address at greccio.org'];
const MAYBE_MAIL = ['^([A-Za-z0-9._%+-]+@greccio\\.org)?$', 'Use an address at greccio.org, or leave it empty'];
const DATE = ['^[0-9]{4}-[0-9]{2}-[0-9]{2}$', 'Write a date like 2026-08-24'];
const HREF = ['^(/|/[a-z0-9-]+(/[a-z0-9-]+)?(#[a-z0-9-]+)?|#[a-z0-9-]+|/_files/ugd/[A-Za-z0-9_.-]+\\.pdf|pinned:(donate|residents)|mailto:[A-Za-z0-9._+-]+@greccio\\.org(\\?subject=[A-Za-z0-9%._~-]*)?|tel:\\+1[0-9]{10}|https://[^\\s]+)$', 'Write a page like /properties, a PDF like /_files/ugd/file.pdf, Donate as pinned:donate, the resident portal as pinned:residents, an email like mailto:info@greccio.org (with at most ?subject=), or a full https address on a site listed in src/lib/link-hosts.json'];
const LINK = 'Where it goes: a page on this site (/properties), a PDF (/_files/ugd/file.pdf), the Donate page (pinned:donate), an email at greccio.org, or an https address on a site listed in src/lib/link-hosts.json';
const ALT = 'What the photo shows, for people who cannot see it';
const BODY = { widget: 'markdown', modes: ['rich_text', 'raw'], buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list'], editor_components: [] };

// What each settings field is called in the editor. A name that ends in Heading,
// Text, Photo, Alt, Link, Label, or Name is built from the part before it.
const NAMES: Record<string, string> = {
  title: 'Page title (the browser tab and search engines)', description: 'One or two sentences for search engines', heading: 'Heading', text: 'Text', lead: 'First paragraph', place: 'Where Greccio works (the first line under the headline)', subhead: 'Line under the heading',
  label: 'Words on the link', href: 'Where it goes', name: 'Name', legalName: 'Legal name', mission: 'Mission (footer)', note: 'Note', items: 'Items', id: 'Name used in pages, like {{impact}}',
  street: 'Street', city: 'City', region: 'State', regionCode: 'State code', zip: 'ZIP', phone: 'Phone', fax: 'Fax', email: 'Email', hours: 'Office hours (greccio.org lists none; left empty, the footer shows nothing)',
  waitlistEmail: 'Waitlist email', waitlistSubject: 'Waitlist email subject line', coordinator: 'Section 504 Coordinator (the footer notice)', address: 'Address', contacts: 'People to contact', role: 'Title',
  links: 'Outside links', donate: 'Donate (pinned: a change needs a code review)', residents: 'Resident portal (AppFolio): pay rent and request maintenance (pinned: a change needs a code review)', careers: 'Careers', facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube',
  headline: 'Headline', portrait: 'Portrait', properties: 'Properties', listings: 'Listed communities', resources: 'Resident resources', maintenance: 'Maintenance', help: 'Ways to help', quote: 'Quote (word for word, never beside someone else’s photo)', quoteName: 'Who said it', quoteLink: 'Link to their story',
  photo: 'Photo', first: 'First column', second: 'Second column', with: 'With', without: 'Without', columns: 'Column headings', rows: 'Rows', tableCaption: 'Table caption', how: 'How it works', instructions: 'Instructions', initiative: 'Initiative', contact: 'Contact line',
  donations: 'Donations', enterpriseZone: 'Enterprise Zone', reports: 'Annual reports', audits: 'Audits', blog: 'Newsfeed', events: 'Events', financialInformation: 'Financial Information', teller: 'Teller County', volunteer: 'Volunteer', whatWeDo: 'What We Do', categories: 'Categories',
};
const PART: Record<string, string> = { Heading: 'heading', Text: 'text', Photo: 'photo', Alt: ALT.toLowerCase(), Name: 'name', Link: 'link', Label: 'words on the link' };
function call(key: string): string {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const m = /^(.+?)(Heading|Text|Photo|Alt|Name|Link|Label)$/.exec(key);
  if (m && Object.hasOwn(NAMES, m[1])) return `${NAMES[m[1]].replace(/ \(.*\)$/, '')}: ${PART[m[2]]}`;
  throw new Error(`src/pages/admin/config.yml.ts has no name for the field "${key}"`);
}

/** The editor's field for one settings value, from the value itself. */
function field(name: string, all: Json[], whole: boolean, at: string): Field {
  const v = all[0];
  const base = { name, required: whole };
  if (typeof v === 'boolean') return { name, label: call(name), widget: 'boolean', required: false, default: false };
  if (typeof v === 'number') return { ...base, label: call(name), widget: 'number', value_type: 'int' };
  if (typeof v === 'string') {
    if (v.startsWith('/photos/')) return { ...base, label: call(name), widget: 'image', choose_url: false };
    if (at === 'site.links' && (name === 'donate' || name === 'residents')) return { ...base, label: call(name), widget: 'string', pattern: exact(pinned[name]) };
    if (at === 'site.links') return { ...base, label: call(name), widget: 'string', pattern: ['^https://[^\\s]+$', 'A full https address on a site listed in src/lib/link-hosts.json'] };
    if (name === 'href' || name.endsWith('Link')) return { ...base, label: name === 'href' ? LINK : call(name), widget: 'string', pattern: HREF };
    if (name === 'phone' || name === 'fax') return { ...base, label: call(name), widget: 'string', pattern: whole ? PHONE : MAYBE_PHONE };
    if (name === 'email' || name === 'waitlistEmail') return { ...base, label: call(name), widget: 'string', pattern: whole ? MAIL : MAYBE_MAIL };
    return { ...base, label: call(name), widget: all.some((x) => String(x).length > 90) ? 'text' : 'string' };
  }
  if (Array.isArray(v)) {
    const items = (all as Json[][]).flat();
    if (!items.length) throw new Error(`${at}.${name} is an empty list, so the editor cannot tell what belongs in it`);
    if (typeof items[0] === 'string') return { ...base, label: call(name), widget: 'list', field: { name: 'line', label: 'Text', widget: items.some((x) => String(x).length > 90) ? 'text' : 'string' } };
    if (Array.isArray(items[0])) return { ...base, label: call(name), widget: 'list', field: { name: 'cell', label: 'Cells', widget: 'list' } };
    const inside = fields(items as { [k: string]: Json }[], `${at}.${name}`);
    const first = ['label', 'name', 'heading', 'role', 'text'].find((k) => inside.some((f) => f.name === k));
    return { ...base, label: call(name), widget: 'list', collapsed: true, ...(first ? { summary: `{{${first}}}` } : {}), fields: inside };
  }
  return { ...base, label: call(name), widget: 'object', collapsed: true, fields: fields(all as { [k: string]: Json }[], `${at}.${name}`) };
}
const fields = (entries: { [k: string]: Json }[], at: string): Field[] =>
  [...new Set(entries.flatMap((e) => Object.keys(e)))].filter((k) => !k.startsWith('_')).map((k) => {
    const has = entries.filter((e) => k in e).map((e) => e[k]);
    return field(k, has, has.length === entries.length && !has.some((x) => x === ''), at);
  });

export const GET: APIRoute = async ({ site }) => {
  // Placeholder on purpose: the demo must never point the CMS at the shared
  // Elf Days repo. Greccio sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/greccio-site');
  const branch = env('CMS_BRANCH', 'main');
  const p = env('CMS_PATH_PREFIX', '').replace(/^\/+/, '').replace(/\/?$/, '/').replace(/^\/$/, '');
  const base = (site?.origin ?? 'http://localhost:4321').replace(/\/$/, '');
  const c = `${p}src/content`;
  const text = (name: string, label: string, more: Field = {}): Field => ({ name, label, widget: 'string', ...more });
  const maybe = (name: string, label: string, more: Field = {}): Field => text(name, label, { required: false, ...more });
  const flag = (name: string, label: string): Field => ({ name, label, widget: 'boolean', default: false, required: false });
  const num = (name: string, label: string): Field => ({ name, label, widget: 'number', value_type: 'int' });
  const photo = (required: boolean, name = 'photo', label = 'Photo'): Field => ({ name, label, widget: 'image', required, choose_url: false });
  const link = (name: string, label: string): Field => ({ name, label, widget: 'list', required: false, collapsed: true, summary: '{{label}}', fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF }), maybe('note', 'Note after the link')] });
  const clock = { widget: 'datetime', format: 'YYYY-MM-DDTHH:mm', date_format: 'YYYY-MM-DD', time_format: 'HH:mm', picker_utc: false };
  const folder = { create: true, extension: 'md', format: 'frontmatter', slug: '{{slug}}', editor: { preview: false } };
  const SETTING_LABELS: Record<string, string> = { site: 'Contact details, office hours, the 504 coordinator, and outside links', home: 'Home page', heads: 'Page heads (Properties, Teller County, What We Do, and others)', 'what-we-do': 'What We Do', giving: 'Giving: Financial Donations and Financial Information', categories: 'Newsfeed categories' };

  const config = {
    backend: { name: 'github', repo, branch, base_url: base, auth_endpoint: 'api/auth' },
    publish_mode: 'editorial_workflow',
    ...(process.env.VERCEL ? {} : { local_backend: true }),
    site_url: base,
    display_url: base,
    logo_url: '/icon-512.png',
    media_folder: `${p}src/assets/photos`,
    public_folder: '/photos',
    collections: [
      {
        name: 'properties', label: 'Properties', label_singular: 'Property', folder: `${c}/properties`, identifier_field: 'name', ...folder,
        description: 'One community. Its address is its file name (/cedars), so old links keep working. The Properties page groups them by area.',
        summary: '{{name}}: {{town}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), text('title', 'Page title (the browser tab and search engines)'), maybe('description', 'One or two sentences for search engines', { widget: 'text' }),
          flag('directory', 'Listed on the Properties page (off for Bentley Commons Leasing)'),
          num('order', 'Order on the Properties page (lower numbers first)'),
          { name: 'group', label: 'Area', widget: 'select', options: [{ label: 'Colorado Springs', value: 'springs' }, { label: 'Teller County', value: 'teller' }, { label: 'Seniors 62+', value: 'seniors' }] },
          flag('seniors', 'A seniors community (62+), said up front'),
          maybe('tagline', 'Line above the name'), text('kind', 'Kind (Apartments, Townhomes)'), text('town', 'Town'), text('address', 'Address'),
          { name: 'banner', label: 'Banner lines', widget: 'list', required: false, field: { name: 'line', label: 'Line', widget: 'string' } },
          maybe('opening', 'Opening line'),
          photo(true), text('photoAlt', ALT), flag('rendering', 'The picture is an architect’s rendering, not a photo'),
          { name: 'units', label: 'Units', widget: 'list', required: false, field: { name: 'line', label: 'Unit', widget: 'string' } },
          maybe('incomesHeading', 'Heading over the income tables'),
          { name: 'incomes', label: 'Income tables (exactly as Greccio gives them)', widget: 'list', required: false, collapsed: true, summary: '{{heading}}', fields: [text('heading', 'Heading'), maybe('note', 'Note'), { name: 'rows', label: 'Rows', widget: 'list', fields: [text('household', 'Household'), text('range', 'Qualifying income')] }] },
          { name: 'features', label: 'Amenities and features', widget: 'list', required: false, collapsed: true, summary: '{{heading}}', fields: [text('heading', 'Heading'), { name: 'items', label: 'Items', widget: 'list', field: { name: 'line', label: 'Item', widget: 'string' } }] },
          maybe('phone', 'Office phone', { pattern: MAYBE_PHONE }), maybe('email', 'Email', { pattern: MAYBE_MAIL }), maybe('emailSubject', 'Email subject line'), maybe('contactHeading', 'Heading over the contact lines'),
          link('links', 'Interest, leasing, and other links'),
          flag('screening', 'Show the portable tenant screening notice (word for word, from src/lib/legal.ts)'),
          { name: 'body', label: 'About the property', required: false, ...BODY },
        ],
      },
      {
        name: 'posts', label: 'Newsfeed posts and newsletters', label_singular: 'Post', folder: `${c}/posts`, identifier_field: 'title', ...folder,
        description: 'A post or resident newsletter. Its address is /post/ and its file name. A newsletter’s pages are images with plain alt text; add a word-for-word transcript, checked against the images, never a summary.',
        summary: '{{date}}: {{title}}', sortable_fields: ['date', 'title'],
        fields: [
          text('title', 'Title'), text('date', 'Date (2026-08-24)', { pattern: DATE }), maybe('updated', 'Updated (2026-08-30)', { pattern: ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', 'Write a date like 2026-08-30, or leave it empty'] }),
          { name: 'category', label: 'Category', widget: 'select', options: [{ label: 'Resident Newsletter', value: 'resident-newsletter' }, { label: 'Greccio Resident Story', value: 'greccio-resident-story' }, { label: 'News', value: 'news' }] },
          text('description', 'One or two sentences for the Newsfeed and search engines', { widget: 'text' }),
          photo(false, 'cover', 'Cover photo'), maybe('coverAlt', ALT),
          { name: 'pages', label: 'Newsletter pages, as images, in order', widget: 'list', required: false, collapsed: true, summary: '{{alt}}', fields: [text('src', 'Image (/newsletters/name.webp, in src/assets/newsletters)', { pattern: ['^/newsletters/[a-z0-9-]+\\.webp$', 'Write it like /newsletters/name.webp'] }), text('alt', 'Plain alt text (Part 1 of 4 of the ... Newsletter, as an image.)'), num('width', 'Width in pixels'), num('height', 'Height in pixels')] },
          { name: 'photos', label: 'Photos', widget: 'list', required: false, collapsed: true, summary: '{{alt}}', fields: [photo(true, 'src'), text('alt', ALT)] },
          { name: 'transcript', label: 'Transcript of the newsletter images (word for word, never a summary)', required: false, ...BODY },
          maybe('transcriptChecked', 'Date the transcript was checked against the images, twice'),
          link('files', 'Files (PDFs)'),
          { name: 'body', label: 'Text', required: false, ...BODY },
        ],
      },
      {
        name: 'events', label: 'Events', label_singular: 'Event', folder: `${c}/events`, identifier_field: 'title', ...folder,
        description: 'One event on /event-list. It leaves the page by itself once it ends (Colorado Springs time); no rebuild is needed. When none are left, the page says so.',
        summary: '{{start}}: {{title}}', sortable_fields: ['start', 'title'],
        fields: [
          text('title', 'Title'),
          { name: 'start', label: 'Starts, Colorado Springs time', ...clock },
          { name: 'end', label: 'Ends, Colorado Springs time', ...clock },
          maybe('place', 'Place'), maybe('address', 'Address'), maybe('summary', 'One line about it', { widget: 'text' }),
          { name: 'link', label: 'Link', widget: 'object', required: false, collapsed: true, fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF }), maybe('note', 'Note after the link')] },
          { name: 'body', label: 'About the event', required: false, ...BODY },
        ],
      },
      {
        name: 'programs', label: 'Resident resources (programs)', label_singular: 'Program', folder: `${c}/programs`, identifier_field: 'name', ...folder,
        description: 'One program on What We Do, in its group.',
        summary: '{{group}}: {{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'),
          { name: 'group', label: 'Group', widget: 'select', options: ['Stabilization Services', 'Enrichment Program & Services'] },
          num('order', 'Order in its group (lower numbers first)'),
          { name: 'link', label: 'Link', widget: 'object', required: false, collapsed: true, fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF }), maybe('note', 'Note after the link')] },
          { name: 'body', label: 'About it', required: false, ...BODY },
        ],
      },
      {
        name: 'roles', label: 'Volunteer opportunities', label_singular: 'Opportunity', folder: `${c}/roles`, identifier_field: 'name', ...folder,
        description: `One way to volunteer. The application stays on Greccio’s live page (${fixed.volunteer.address}).`,
        summary: '{{name}}', sortable_fields: ['order', 'name'],
        fields: [text('name', 'Name'), num('order', 'Order (lower numbers first)'), photo(false), maybe('photoAlt', ALT), { name: 'body', label: 'About it', required: false, ...BODY }],
      },
      {
        name: 'pages', label: 'Pages', label_singular: 'Page', folder: `${c}/pages`, identifier_field: 'heading', ...folder, create: false, delete: false,
        description: 'About, Our Story, Ways to Give, Greccio Commercial, GPR Properties, and Sunrise at Shiloh Mesa. Each "## Heading" in the text starts a row. A page’s address is its file name, so old links keep working.',
        summary: '{{heading}}',
        fields: [
          text('title', 'Page title (the browser tab and search engines)'), text('heading', 'Heading'), text('description', 'One or two sentences for search engines', { widget: 'text' }), maybe('lead', 'First line', { widget: 'text' }),
          photo(false), maybe('photoAlt', ALT), flag('art', 'Show the drawn neighborhood in the page head (Properties and What We Do only)'),
          maybe('sky', 'The heading of one row to set on the sky field (optional; Our Story uses its mission)'),
          link('actions', 'Buttons'),
          { name: 'body', label: 'Text (Markdown: "## " starts a row)', required: false, ...BODY },
        ],
      },
      { name: 'settings', label: 'Contact details, home page, and giving', editor: { preview: false }, files: Object.keys(settings).sort().map((n) => ({ name: n, label: SETTING_LABELS[n] ?? n, file: `${c}/settings/${n}.json`, fields: fields([settings[n]], n) })) },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
