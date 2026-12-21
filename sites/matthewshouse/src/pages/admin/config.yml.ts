// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. Pages, posts, articles, events, and the
// team match src/content.config.ts. The fields for the
// settings files are read from the JSON files themselves, so a page never holds
// words the editor cannot reach; the names below say what each field is.
// scripts/check-cms.mjs stops the build when the two drift apart.
// The output is JSON, which is also valid YAML.
import type { APIRoute } from 'astro';
import { pinned } from '../../lib/links';
import { AUTH_PATH } from '../../lib/oauth';

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;
type Field = Record<string, unknown>;
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const load = (files: Record<string, unknown>) => Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.json$/g, ''), v as { [k: string]: Json }]));
const settings = load(import.meta.glob('../../content/settings/*.json', { eager: true, import: 'default' }));

const quote = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (url: string) => [`^${quote(url)}$`, `This link is pinned to ${url}. A change needs a code review (src/lib/link-hosts.json).`];
const PHONE = ['^[0-9]{3}[-.][0-9]{3}[-.][0-9]{4}$', 'Write it like 970-555-0100 or 970.555.0100'];
const MAYBE_PHONE = ['^([0-9]{3}[-.][0-9]{3}[-.][0-9]{4})?$', 'Write it like 970-555-0100, or leave it empty'];
const MAIL = ['^[A-Za-z0-9._%+-]+@[Tt]he[Mm]atthews[Hh]ouse\\.org$', 'Use an address at thematthewshouse.org'];
const MAYBE_MAIL = ['^([A-Za-z0-9._%+-]+@[Tt]he[Mm]atthews[Hh]ouse\\.org)?$', 'Use an address at thematthewshouse.org, or leave it empty'];
const DATE = ['^[0-9]{4}-[0-9]{2}-[0-9]{2}$', 'Write a date like 2026-11-09'];
const HREF = ['^(/([a-z0-9-]+/)*(#[a-z0-9-]+)?|#[a-z0-9-]+|pinned:(donate|volunteer)|mailto:[A-Za-z0-9._+-]+@[Tt]he[Mm]atthews[Hh]ouse\\.org(\\?subject=[A-Za-z0-9%._~-]*)?|tel:(\\+1[0-9]{10}|911)|https://[^\\s]+)$', 'Write a page like /about-us/ (with the slash at the end), Donate as pinned:donate, open volunteer positions as pinned:volunteer, an email like mailto:info@thematthewshouse.org, or a full https address on a site listed in src/lib/link-hosts.json'];
const LINK = 'Where it goes: a page on this site (/about-us/), Donate (pinned:donate), open volunteer positions (pinned:volunteer), an email at thematthewshouse.org, or an https address on a site listed in src/lib/link-hosts.json';
const ALT = 'What the photo shows, for people who cannot see it';
const BODY = { widget: 'markdown', modes: ['rich_text', 'raw'], buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list'], editor_components: [] };

// What each settings field is called in the editor. A name that ends in Heading,
// Text, Photo, Alt, Link, Label, or Name is built from the part before it.
const NAMES: Record<string, string> = {
  title: 'Page title (the browser tab and search engines)', description: 'One or two sentences for search engines', heading: 'Heading', text: 'Text', intro: 'Introduction', lede: 'First paragraph',
  label: 'Words on the link', href: 'Where it goes', name: 'Name', mission: 'Mission (footer)', note: 'Note', items: 'Items', lines: 'Lines', kicker: 'The small heading above',
  ein: 'EIN line, word for word (footer)', email: 'Email', office: 'Administrative office', street: 'Street', city: 'City', region: 'State', zip: 'ZIP', phone: 'Phone', hours: 'Hours, as written',
  shelter: 'The Landing Youth Shelter', dockLabel: 'Words beside the shelter number (the dock and the header)', schedule: 'Schedule note',
  crisis: 'The crisis numbers, one for each role. Every page, the dock, the header, and the footer use these, and a sentence writes one as {{shelterVoice}} (970-555-0100) or {{shelterVoice.dots}} (970.555.0100). 911 is fixed in the code', shelterVoice: 'The Landing, voice line', shelterText: 'The Landing, text line', youthPrograms: 'Youth and young adult programming', parents: 'Parents or caregivers of children under age 18',
  line: 'Its line (youthPrograms or parents; the numbers are in Contacts)',
  emergency: 'It’s An Emergency: the four lines, word for word, in this order: shelter, programming, parents, 911. Write a number as {{shelterVoice}}, {{youthPrograms}}, or {{parents}}', locations: 'Locations and hours (Contact)',
  links: 'Outside links', donate: 'Donate on Qgiv (pinned: a change needs a code review)', volunteer: 'Open volunteer positions on InitLive (pinned: a change needs a code review)', facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', store: 'Online Store', jobs: 'Work With Us (Indeed)', landingMap: 'The Landing on Google Maps',
  headingFirst: 'Headline, first part', headingMiddle: 'Headline, middle part', headingLast: 'Headline, last part', hero: 'Team photo', heroPhonePhoto: 'Team photo, the closer crop for phones',
  shelter_: 'A safe place to land', programs: 'Programs', story: 'From Day One', storyQuote: 'Jerri’s words, as quoted', give: 'Together We Are Stronger', volunteerLabel: 'Volunteer link: words',
  photo: 'Photo', alt: ALT, position: 'Where the crop keeps its subject (50% 30%)', linkLabel: 'Words on the home page link', end: 'Ends (2026-12-31T23:59, Fort Collins time): the home link and callouts hide after this, with no rebuild', button: 'Button words',
  levels: 'Gift levels, word for word', amount: 'Amount', stops: 'Stops', when: 'When', storiesText: 'Stories', tax: 'Tax credit', closing: 'Closing',
  promise: 'Free, confidential line', refer: 'Referral link', facts: 'Quick facts', helping: 'Pages for helping someone else', alone: 'You don’t have to figure this out alone', referButton: 'Refer or Sign Up button: words',
  quote: 'Pull quote', services: 'Services', steps: 'How it works', places: 'Places', kind: 'What it is', address: 'Address', believe: 'We Believe in Your Full Potential', faq: 'Frequently asked questions',
  administrative: 'Administrative Team', development: 'Development Team', board: 'Board of Directors', since: 'Serving TMH Since', partners: 'Our Partners', help: 'Link to the gift levels', journey: 'None of us get where we’re going alone',
  why: 'Why it matters', tiers: 'Membership tiers, word for word', members: 'Business members', talk: 'Ready to Get Rooted?', contacts: 'Development team contacts', role: 'Title',
  sections: 'Report sections', id: 'Link name (#section), lowercase with hyphens', financials: 'Financials', donations: '2025 donations', total: 'Total contributions', donors: 'Donors & Partners', lists: 'Donor and partner lists', names: 'Names',
};
const PART: Record<string, string> = { Kicker: 'the small heading above', Heading: 'heading', Text: 'text', Photo: 'photo', Alt: ALT.toLowerCase(), Name: 'name', Link: 'link', Label: 'words on the link', Quote: 'quote' };
function call(key: string): string {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const m = /^(.+?)(Kicker|Heading|Text|Photo|Alt|Name|Link|Label|Quote)$/.exec(key);
  if (m && Object.hasOwn(NAMES, m[1])) return `${NAMES[m[1]].replace(/ \(.*\)$/, '')}: ${PART[m[2]]}`;
  if (m && Object.hasOwn(NAMES, `${m[1]}_`)) return `${NAMES[`${m[1]}_`]}: ${PART[m[2]]}`;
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
    if (at === 'site.links' && Object.hasOwn(pinned, name)) return { ...base, label: call(name), widget: 'string', pattern: exact(pinned[name as keyof typeof pinned]) };
    if (at === 'site.links') return { ...base, label: call(name), widget: 'string', pattern: ['^https://[^\\s]+$', 'A full https address on a site listed in src/lib/link-hosts.json'] };
    if (name === 'href' || name.endsWith('Link')) return { ...base, label: name === 'href' ? LINK : call(name), widget: 'string', pattern: HREF };
    // A crisis number is one field per role, written with hyphens (src/lib/lines.ts).
    if (at === 'site.crisis') return { ...base, required: true, label: call(name), widget: 'string', pattern: ['^[0-9]{3}-[0-9]{3}-[0-9]{4}$', 'Write it like 970-555-0100'] };
    if (name === 'line') return { ...base, required: false, label: call(name), widget: 'select', options: ['', 'youthPrograms', 'parents'] };
    if (name === 'phone') return { ...base, label: call(name), widget: 'string', pattern: whole ? PHONE : MAYBE_PHONE };
    if (name === 'email') return { ...base, label: call(name), widget: 'string', pattern: whole ? MAIL : MAYBE_MAIL };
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
  // Elf Days repo. The Matthews House sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/matthewshouse-site');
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
  const SETTING_LABELS: Record<string, string> = { site: 'Contacts, emergency numbers, locations and hours, and the footer', home: 'Home page', campaign: 'End-of-year campaign: dates, end date, levels, stops, and button', giving: 'Giving: planned giving, the tax credit, and the development contact', volunteer: 'Volunteer info', programs: 'Programs: ages, referral links, and contacts', shelter: 'The Landing Youth Shelter and Get help', about: 'About Us: the story, team headings, and partners', membership: 'Business Membership: tiers and contacts', report: 'Annual Report 2025: figures, stories, and donor lists' };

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
        name: 'pages', label: 'Pages', label_singular: 'Page', folder: `${c}/pages`, identifier_field: 'title', ...folder, create: false, delete: false,
        description: 'The program pages, Volunteer, Ways to Give, Our Work, and the other pages. Each "## Heading" in the text starts a section; a photo at the top of a section makes it a story row, and a photo right under a "### " heading is that item’s small photo. A page’s address is its file name, so old links keep working.',
        summary: '{{title}}',
        fields: [
          text('title', 'Page title (the browser tab and search engines)'), maybe('heading', 'Heading, if not the title'), maybe('kicker', 'The small heading above it'),
          maybe('lede', 'First paragraph', { widget: 'text' }), maybe('description', 'One or two sentences for search engines', { widget: 'text' }),
          photo(false), maybe('photoAlt', ALT), maybe('position', 'Where the crop keeps its subject (50% 30%)'),
          link('actions', 'Links under the head'),
          { name: 'line', label: 'A program’s line, by role (the numbers are in Settings, Contacts)', widget: 'select', required: false, options: ['', 'youthPrograms', 'parents'] },
          flag('referral', 'A program page: show Refer or Sign Up (to /program-referral/)'),
          { name: 'band', label: 'The one section set on cream: its heading, lower case, with hyphens for spaces (our-approach). Leave empty for none.', widget: 'string', required: false, pattern: ['^[a-z0-9-]*$', 'a section id like our-approach'] },
          { name: 'body', label: 'Text (Markdown: "## " starts a section)', required: false, ...BODY },
        ],
      },
      {
        name: 'posts', label: 'Blog posts', label_singular: 'Post', folder: `${c}/posts`, identifier_field: 'title', ...folder,
        description: 'A blog post. Its address is its file name (/host-homes/), as on the old site.',
        summary: '{{title}}', sortable_fields: ['date', 'title'],
        fields: [
          text('title', 'Title'), maybe('date', 'Date (2026-11-09), if the post shows one', { pattern: ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', 'Write a date like 2026-11-09, or leave it empty'] }),
          maybe('description', 'One or two sentences for search engines', { widget: 'text' }),
          photo(false, 'cover', 'Cover photo'), maybe('coverAlt', ALT), maybe('coverPosition', 'Where the crop keeps its subject (50% 30%)'),
          flag('whole', 'Kept whole, word for word (no cuts)'),
          { name: 'body', label: 'Text', required: false, ...BODY },
        ],
      },
      {
        name: 'events', label: 'Events', label_singular: 'Event', folder: `${c}/events`, identifier_field: 'title', ...folder,
        description: 'One event on /events/. It leaves the page by itself once it ends (Fort Collins time); no rebuild is needed. When none are left, the page says so.',
        summary: '{{start}}: {{title}}', sortable_fields: ['start', 'title'],
        fields: [
          text('title', 'Title'),
          { name: 'start', label: 'Starts, Fort Collins time', ...clock },
          { name: 'end', label: 'Ends, Fort Collins time', ...clock },
          { name: 'lang', label: 'Language', widget: 'select', options: [{ label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }], default: 'en' },
          maybe('place', 'Place'), maybe('address', 'Address'), maybe('summary', 'One line about it', { widget: 'text' }),
          { name: 'registration', label: 'Registration link', widget: 'object', required: false, collapsed: true, fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF })] },
          { name: 'body', label: 'About the event', required: false, ...BODY },
        ],
      },
      {
        name: 'team', label: 'Team and board', label_singular: 'Person', folder: `${c}/team`, identifier_field: 'name', ...folder,
        description: 'One person on About Us. Name people only as The Matthews House names them. Board members have no photos.',
        summary: '{{group}}: {{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), text('role', 'Title'),
          { name: 'group', label: 'Group', widget: 'select', options: [{ label: 'Administrative Team', value: 'administrative' }, { label: 'Development Team', value: 'development' }, { label: 'Program Directors', value: 'programs' }, { label: 'Board of Directors', value: 'board' }] },
          num('order', 'Order in its group (lower numbers first)'), maybe('since', 'Serving TMH Since (a year)'),
          maybe('email', 'Email', { pattern: MAYBE_MAIL }),
          photo(false), maybe('photoAlt', ALT),
          { name: 'body', label: 'Bio', required: false, ...BODY },
        ],
      },
      { name: 'settings', label: 'Settings: contacts and footer, home page, campaign, giving, and more', editor: { preview: false }, files: Object.keys(settings).sort().map((n) => ({ name: n, label: SETTING_LABELS[n] ?? n, file: `${c}/settings/${n}.json`, fields: fields([settings[n]], n) })) },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
