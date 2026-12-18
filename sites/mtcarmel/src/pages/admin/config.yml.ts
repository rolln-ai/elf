// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. Events, programs, and people match src/content.config.ts.
// The fields for pages and settings are read from the JSON files themselves, so
// a page never holds words the editor cannot reach; the names below say what
// each field is. scripts/check-cms.mjs stops the build when the two drift apart.
// The output is JSON, which is also valid YAML.
import type { APIRoute } from 'astro';
import { pinned } from '../../lib/links';

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;
type Field = Record<string, unknown>;
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const load = (files: Record<string, unknown>) => Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.json$/g, ''), v as { [k: string]: Json }]));
const pages = load(import.meta.glob('../../content/pages/*.json', { eager: true, import: 'default' }));
const settings = load(import.meta.glob('../../content/settings/*.json', { eager: true, import: 'default' }));

const quote = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (url: string) => [`^${quote(url)}$`, `This link is pinned to ${url}. A change needs a code review (src/lib/link-hosts.json).`];
const PHONE = ['^[0-9]{3}-[0-9]{3}-[0-9]{4}$', 'Write it like 719-845-4838'];
const MAIL = ['^[A-Za-z0-9._%+-]+@mc-wcc\\.org$', 'Use an address at mc-wcc.org'];
const DAY = ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', 'Write a date like 2027-04-30, or leave it empty'];
const HREF = ['^(/|/[a-z0-9-]+(/[a-z0-9-]+)?(#[a-z0-9-]+)?|/s/[A-Za-z0-9._+%-]+\\.pdf|pinned:[a-z0-9-]+|mailto:[A-Za-z0-9._%+-]+@mc-wcc\\.org|tel:\\+1[0-9]{10}|https://(?!(?:www\\.)?mtcarmelcenter\\.org)[^\\s]+)$', 'Write a page like /catering, a PDF like /s/file.pdf, an email like mailto:csegotta@mc-wcc.org, or a full https address that is not on mtcarmelcenter.org'];
const LINK = 'Where it goes: a page on this site (/catering), a PDF (/s/file.pdf), the Donate form (pinned:donate), the Legacy Brick store (pinned:bricks), or an https address on a site listed in src/lib/link-hosts.json';
// A Beacon issue: a PDF here, a share link to one file, or "live" for the copy on Mt. Carmel's own Newsletter page.
const ISSUE = ['^(/s/[A-Za-z0-9._+%-]+\\.pdf|live|https://phillong-my\\.sharepoint\\.com/:b:/[gps]/[A-Za-z0-9._-]+/[A-Za-z0-9_-]{20,}(\\?e=[A-Za-z0-9]+)?)$', 'Write a PDF like /s/file.pdf, a share link to one file (https://phillong-my.sharepoint.com/:b:/p/name/code), or live for the issue on mtcarmelcenter.org/newsletter. Never a path into someone’s OneDrive folders.'];
const PHOTO = 'Photo';
const ALT = 'What the photo shows, for people who cannot see it';
const BODY = { widget: 'markdown', modes: ['rich_text', 'raw'], buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list'], editor_components: ['image'] };

// What each field is called in the editor. A name that ends in Heading, Text,
// Photo, Alt, Link, or Name is built from the part before it.
const NAMES: Record<string, string> = {
  title: 'Page title (the browser tab and search engines)', description: 'One or two sentences for search engines', heading: 'Heading', text: 'Text', body: 'Text (Markdown: "## " starts a section, a picture alone on its line becomes a figure)',
  lead: 'First paragraph', label: 'Words on the link', href: 'Where it goes', name: 'Name', place: 'Place line above the heading', headline: 'Headline, one line per row', headlineMore: 'Line under the headline',
  dancers: 'Dancers photo', events: 'Upcoming events', eventsShown: 'How many dated events the home page shows', campus: 'Campus photo', contact: 'Contact us', places: 'Gardens and venues', venues: 'Event venues', health: 'Health services',
  history: 'History', years: 'Years', year: 'Year', garden: 'Garden photo', brick: 'Inscribed brick without the logo (price)', brickLogo: 'Inscribed brick with the logo (price)', bricks: 'Legacy Bricks', gift: 'Gold gift section at the foot of the page (with the ribbon)', smallPhoto: 'Small round photo', smallAlt: 'What the small photo shows',
  enterpriseZone: 'Enterprise Zone line', street: 'Street', city: 'City', region: 'State', zip: 'ZIP', hours: 'Hours', mission: 'Footer line', register: 'Registration phone (the gold button)', contacts: 'People to call',
  id: 'Name used in pages, like {{venues}}', role: 'Title', job: 'What they answer for (footer)', phone: 'Phone', email: 'Email', salud: 'Salud Family Health Centers', clinic: 'Clinic', dental: 'Dental',
  gardens: 'Sister Blandina Wellness Gardens', open: 'Open line', season: 'Season', weather: 'Weather line', notice: 'Notice', noticeUntil: 'Show the notice until (2027-04-30)', links: 'Outside links',
  donate: 'Donate (pinned: a change needs a code review)', facebook: 'Facebook', map: 'Map of the campus', gardensMap: 'Map of the Gardens', veterans: 'Veterans center',
  photo: 'Photo', caption: 'Words under the photo', capacity: 'Capacity', types: 'Kinds of events', booking: 'Booking', issues: 'Issues, newest first', date: 'Month (2026-12)',
  live: 'Link to the form on the live site (the address is fixed; only its words change here)', venue: 'Its row on Event Spaces', order: 'Order (lower numbers first)', kind: 'Group (Indoor spaces or Outdoor spaces)',
  weekly: 'Weekly classes', none: 'Line shown when no event is coming up', staff: 'Staff', managers: 'Board of Managers', trustees: 'Board of Trustees', founder: 'Founder',
  actions: 'Buttons', give: 'Ready to give', family: 'Mt. Carmel Family line',
  levels: 'Sponsorship levels', amount: 'Amount', benefits: 'Benefits', note: 'Note', items: 'Items', more: 'More', call: 'Call line', quotes: 'Testimonials (shown only on Catering, never beside a photo)', who: 'Who', quote: 'Quote',
};
const PART: Record<string, string> = { Heading: 'heading', Text: 'text', Photo: 'photo', Alt: 'what the photo shows, for people who cannot see it', Name: 'name', Link: 'words on the link', Caption: 'words under the photo' };
function call(key: string): string {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const m = /^(.+?)(Heading|Text|Photo|Alt|Name|Link|Caption)$/.exec(key);
  if (m && Object.hasOwn(NAMES, m[1])) return `${NAMES[m[1]].replace(/ \(.*\)$/, '')}: ${PART[m[2]]}`;
  throw new Error(`src/pages/admin/config.yml.ts has no name for the field "${key}"`);
}

/** The editor's field for one value, from the value itself. `all` holds every entry's value for the key, so a long line anywhere gets a tall box. */
function field(name: string, all: Json[], whole: boolean, at: string): Field {
  const v = all[0];
  const base = { name, required: whole };
  if (name === 'id') return { ...base, label: 'Anchor', widget: 'hidden' };
  if (name === 'lang') return { ...base, label: 'Language of the words', widget: 'select', required: false, options: [{ label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }] };
  if (typeof v === 'boolean') return { name, label: call(name), widget: 'boolean', required: false, default: false };
  if (typeof v === 'number') return { ...base, label: call(name), widget: 'number', value_type: 'int' };
  if (typeof v === 'string') {
    if (v.startsWith('/photos/')) return { ...base, label: call(name), widget: 'image', choose_url: false };
    if (name === 'body') return { ...base, label: call(name), ...BODY };
    if (name === 'href' && at === 'newsletters.issues') return { ...base, label: 'Where it goes', widget: 'string', pattern: ISSUE };
    if (name === 'href') return { ...base, label: LINK, widget: 'string', pattern: HREF };
    if (at === 'site.links' && name === 'donate') return { ...base, label: call(name), widget: 'string', pattern: exact(pinned.donate) };
    if (name === 'phone' || name === 'register') return { ...base, label: call(name), widget: 'string', pattern: PHONE };
    if (name === 'email') return { ...base, label: call(name), widget: 'string', pattern: MAIL };
    if (name.endsWith('Until')) return { ...base, required: false, label: call(name), widget: 'string', pattern: DAY };
    return { ...base, label: call(name), widget: all.some((x) => String(x).length > 90) ? 'text' : 'string' };
  }
  if (Array.isArray(v)) {
    const items = (all as Json[][]).flat();
    if (!items.length) throw new Error(`${at}.${name} is an empty list, so the editor cannot tell what belongs in it`);
    if (typeof items[0] === 'string') return { ...base, label: call(name), widget: 'list', field: { name: 'line', label: 'Text', widget: items.some((x) => String(x).length > 90) ? 'text' : 'string' } };
    const inside = fields(items as { [k: string]: Json }[], `${at}.${name}`);
    const first = ['label', 'name', 'year', 'who', 'amount', 'text'].find((k) => inside.some((f) => f.name === k));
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
  // Elf Days repo. Mt. Carmel sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/mtcarmel-site');
  const branch = env('CMS_BRANCH', 'main');
  const p = env('CMS_PATH_PREFIX', '').replace(/^\/+/, '').replace(/\/?$/, '/').replace(/^\/$/, '');
  const base = (site?.origin ?? 'http://localhost:4321').replace(/\/$/, '');
  const c = `${p}src/content`;
  const text = (name: string, label: string, more: Field = {}): Field => ({ name, label, widget: 'string', ...more });
  const maybe = (name: string, label: string, more: Field = {}): Field => text(name, label, { required: false, ...more });
  const photo = (required: boolean): Field => ({ name: 'photo', label: PHOTO, widget: 'image', required, choose_url: false });
  const clock = { widget: 'datetime', format: 'YYYY-MM-DDTHH:mm', date_format: 'YYYY-MM-DD', time_format: 'HH:mm', picker_utc: false };
  const folder = { create: true, extension: 'md', format: 'frontmatter', slug: '{{slug}}', editor: { preview: false } };
  const file = (dir: string, name: string, label: string, v: { [k: string]: Json }): Field => ({ name, label, file: `${c}/${dir}/${name}.json`, fields: fields([v], name) });
  const order = ['home', 'wellness-programs', 'event-calendar', 'about-us', 'our-team', 'contact', 'newsletter'];
  const rank = (n: string) => (order.indexOf(n) + 1 || 99);
  const label = (n: string) => (n === 'home' ? 'Home page' : `${String(pages[n].heading ?? pages[n].title)} (/${n})`);
  const cost = maybe('cost', 'Cost line (Free class)');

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
        name: 'events', label: 'Events', label_singular: 'Event', folder: `${c}/events`, identifier_field: 'title', ...folder,
        description: 'One date of a class or event. It leaves the calendar by itself once it ends (Trinidad time); no rebuild is needed. Its address is /event-calendar/ and its file name.',
        summary: '{{start}}: {{title}}', sortable_fields: ['start', 'title'],
        fields: [
          text('title', 'Title'),
          text('program', 'Program (the file name of its program, like zumba, so its dates stay together)', { pattern: ['^[a-z0-9-]+$', 'Lowercase letters, numbers, and dashes'] }),
          { name: 'start', label: 'Starts, Trinidad time', ...clock },
          { name: 'end', label: 'Ends, Trinidad time', ...clock },
          maybe('room', 'Room'), maybe('instructor', 'Instructor'), cost,
          maybe('phone', 'Phone to register (left empty, it is 719-845-4838)', { pattern: PHONE }),
          { name: 'call', label: 'Show “Call to register”', widget: 'boolean', default: true, required: false },
          maybe('full', 'Full: Mt. Carmel’s own words when no spots are left (Class is full!)'),
          maybe('waitlist', 'Waiting list: the line shown in place of “Call to register” while it is full', { widget: 'text' }),
          { name: 'body', label: 'About the event', required: false, ...BODY, editor_components: [] },
        ],
      },
      {
        name: 'programs', label: 'Wellness programs', label_singular: 'Program', folder: `${c}/programs`, identifier_field: 'name', ...folder,
        description: 'What the dates of one class share: its entry on Wellness Programs, and its line in the weekly strip on the home page. The entry leaves the page after its last date.',
        summary: '{{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), maybe('short', 'Short name for the weekly strip (Zumba)'),
          { name: 'order', label: 'Order (lower numbers first)', widget: 'number', value_type: 'int' },
          { name: 'weekly', label: 'Every week (shown in the weekly strip)', widget: 'boolean', default: false, required: false },
          maybe('summary', 'One line about it', { widget: 'text' }), maybe('schedule', 'When (Mon & Wed | 8:30 to 10:00 am)', { widget: 'text' }),
          maybe('room', 'Room'), maybe('instructor', 'Instructor'), cost,
          text('phone', 'Phone to register', { default: '719-845-4838', pattern: PHONE }),
          maybe('note', 'Note (2027 classes begin on January 5th)'), maybe('noteUntil', 'Show the note until (2027-01-05)', { pattern: DAY }),
          { name: 'body', label: 'More about it', required: false, ...BODY, editor_components: [] },
        ],
      },
      {
        name: 'people', label: 'Our Team', label_singular: 'Person', folder: `${c}/people`, identifier_field: 'name', ...folder,
        description: 'Staff are shown with their own headshot and title. Board members are listed with their bios, without photos.',
        summary: '{{name}}: {{role}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'),
          text('role', 'Title'),
          { name: 'list', label: 'Group', widget: 'select', options: [{ label: 'Staff', value: 'staff' }, { label: 'Managers', value: 'managers' }, { label: 'Board of Trustees', value: 'trustees' }, { label: 'Founder', value: 'founder' }] },
          { name: 'order', label: 'Order (lower numbers first)', widget: 'number', value_type: 'int' },
          maybe('phone', 'Phone', { pattern: ['^([0-9]{3}-[0-9]{3}-[0-9]{4})?$', 'Write it like 719-845-4877'] }),
          maybe('email', 'Email', { pattern: ['^([A-Za-z0-9._%+-]+@mc-wcc\\.org)?$', 'Use an address at mc-wcc.org'] }),
          photo(false),
          maybe('photoAlt', ALT),
          { name: 'body', label: 'Bio', required: false, ...BODY, editor_components: [] },
        ],
      },
      { name: 'pages', label: 'Pages', editor: { preview: false }, description: 'Every other page. A page’s address is fixed, so old links keep working.', files: Object.keys(pages).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)).map((n) => file('pages', n, label(n), pages[n])) },
      { name: 'settings', label: 'Contact details, hours, giving, and newsletters', editor: { preview: false }, files: Object.keys(settings).sort().map((n) => file('settings', n, ({ site: 'Contact details, hours, the Gardens, and outside links', giving: 'Giving: brick prices and tax lines', newsletters: 'The Beacon newsletter' } as Record<string, string>)[n] ?? n, settings[n])) },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
