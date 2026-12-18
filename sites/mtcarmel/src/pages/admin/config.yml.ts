// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. Events and people match src/content.config.ts.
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
const GOOGLE = ['^https://(docs\\.google\\.com/forms/d/(e/)?[A-Za-z0-9_-]{20,}/(viewform|edit)(\\?.*)?|forms\\.gle/[A-Za-z0-9]{10,})$', 'Use the address of a Google Form'];
const PHONE = ['^[0-9]{3}-[0-9]{3}-[0-9]{4}$', 'Write it like 303-284-3639'];
const MAIL = ['^[A-Za-z0-9._%+-]+@elsistemacolorado\\.org$', 'Use an address at elsistemacolorado.org'];
const HREF = ['^(/|/[a-z0-9-]+(#[a-z0-9-]+)?|(form|pinned|zeffy|press):[a-z0-9-]+|mailto:[A-Za-z0-9._%+-]+@elsistemacolorado\\.org|tel:\\+1[0-9]{10}|https://.+)$', 'Write a page like /volunteer, a form like form:interest, an email like mailto:info@elsistemacolorado.org, or a full https address'];
const LINK = 'Where it goes: a page on this site (/volunteer), a form (form:interest, form:interes, form:families, form:preschools), the Donate form (pinned:donate), or an https address on a site listed in src/lib/link-hosts.json';
const PHOTO = 'Photo';
const ALT = 'What the photo shows, for people who cannot see it';

// What each field is called in the editor. A name that ends in Heading, Text,
// Photo, Alt, or Name is built from the part before it.
const NAMES: Record<string, string> = {
  title: 'Page title (the browser tab and search engines)', description: 'One or two sentences for search engines', heading: 'Heading', text: 'Text', body: 'Text',
  hero: 'Top of the page', afterschool: 'The Afterschool Music Program', earlyChildhood: 'Early Childhood Music', events: 'Upcoming Events', giving: 'Make a Difference', volunteering: 'Volunteering',
  actions: 'Links', action: 'Link', film: 'Film', forms: 'Forms', form: 'Form', more: 'More', label: 'Words on the link', name: 'Name', names: 'Names', who: 'Who',
  quotes: 'Quotes (each is shown with “who” said it, and never beside a photo of someone else)', quote: 'Quote', stories: 'Student stories', lead: 'First line',
  instruments: 'Instruments (the four names are read out of this line)', students: 'Students line (the number is drawn as that many bows)', facts: 'Short facts', fact: 'Phone or email, by its name in Contact details (programs, development, email)',
  ensembles: 'Ensemble classes', days: 'Days and length', years: 'Years', home: 'Show it on the home page', monthly: 'Monthly giving', month: 'Each month', year: 'Each year', amount: 'Amount',
  accelerando: 'Accelerando Program', masterclasses: 'Masterclasses', lessons: 'Private lessons', lesson: 'Sample lesson plan', can: 'What a donation can do', funding: 'Funding', about: 'About El Sistema Colorado', close: 'Last line',
  partners: 'Partners', lists: 'Partner lists', list: 'Partner preschools', mentors: 'Mentors', mentor: 'Mentors', none: 'Line shown when no event is coming up', noneAction: 'Words on the newsletter link beside that line', past: 'Past events', address: 'Address', hours: 'Office hours', lines: 'Phones and emails',
  condition: 'Condition of instruments', value: 'Value of instruments', charity: 'Charity line', fund: 'Memorial fund', levels: 'Giving levels', others: 'Other donors', belief: 'Belief', numbers: 'Numbers',
  neighborhood: 'Neighborhood classes', preschool: 'Preschool partners', neighborhoodAction: 'Neighborhood classes: link', preschoolActions: 'Preschool partners: links', unique: 'What makes it unique', sheet: 'Family home sheet', survey: 'Family survey', teachers: 'Preschool partner teachers',
  fixed: 'Links that cannot be moved (only their words change here; an address changes in a reviewed commit, in src/lib/link-hosts.json)',
  circles: 'Giving circles', planned: 'Planned giving', sponsor: 'Sponsorship', sponsorships: 'Sponsorships', items: 'Opportunities', places: 'Other ways to give', money: 'Giving money',
  programs: 'Summer programs', dates: 'Dates', note: 'Note', apply: 'How to apply', summary: 'Position summary', duties: 'Essential functions', skills: 'Skills', equity: 'Equity', check: 'Background check', work: 'Volunteer work',
  vision: 'Vision', mission: 'Mission', history: 'History', movement: 'The El Sistema movement', involved: 'Get involved', ways: 'Ways to get involved', jobs: 'Openings', rows: 'Details', why: 'Why work here', join: 'Join our mission', videos: 'Videos', wide: 'Wide photo', before: 'Before applying',
  ensemblesMore: 'Ensemble classes: second paragraph', sheetCaption: 'Family home sheet: words under the picture', partnersHeading: 'Partners: heading',
  newsletters: 'Newsletters, newest first', reports: 'Annual reports, newest first', street: 'Street', city: 'City', region: 'State', zip: 'ZIP', ein: 'EIN', email: 'Email', development: 'Development phone',
  interest: 'Interest form in English', interes: 'Formulario de interés en español', families: 'Families register here', preschools: 'Interested preschools click here', links: 'Outside links', donate: 'Donate (pinned: a change needs a code review)', map: 'Map', social: 'Social media', instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', linkedin: 'LinkedIn',
};
const PART: Record<string, string> = { Heading: 'heading', Text: 'text', Photo: 'photo', Alt: 'what the photo shows, for people who cannot see it', Name: 'name' };
function call(key: string): string {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const m = /^(.+?)(Heading|Text|Photo|Alt|Name)$/.exec(key);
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
  if (typeof v === 'string') {
    if (v.startsWith('/photos/')) return { ...base, label: name === 'photo' ? PHOTO : call(name), widget: 'image', choose_url: false };
    if (name === 'alt') return { ...base, label: ALT, widget: 'string' };
    if (name === 'href' && at.startsWith('documents.')) return { ...base, label: 'Its address: online.fliphtml5.com for a report, the Zeffy newsletter page for a newsletter', widget: 'string', pattern: ['^https://.+$', 'Use a full https address'] };
    if (name === 'href') return { ...base, label: LINK, widget: 'string', pattern: HREF };
    if (at === 'site.forms') return { ...base, label: call(name), widget: 'string', pattern: GOOGLE };
    if (at === 'site.links' && name === 'donate') return { ...base, label: call(name), widget: 'string', pattern: exact(pinned.donate) };
    if (at === 'site' && (name === 'programs' || name === 'development')) return { ...base, label: name === 'programs' ? 'Programs phone' : call(name), widget: 'string', pattern: PHONE };
    if (at === 'site' && name === 'email') return { ...base, label: call(name), widget: 'string', pattern: MAIL };
    if (name === 'fact') return { ...base, label: call(name), widget: 'select', options: ['programs', 'development', 'email'] };
    return { ...base, label: call(name), widget: all.some((x) => String(x).length > 90) ? 'text' : 'string' };
  }
  if (Array.isArray(v)) {
    const items = (all as Json[][]).flat();
    if (!items.length) throw new Error(`${at}.${name} is an empty list, so the editor cannot tell what belongs in it`);
    if (typeof items[0] === 'string') return { ...base, label: call(name), widget: 'list', field: { name: 'line', label: 'Text', widget: items.some((x) => String(x).length > 90) ? 'text' : 'string' } };
    const inside = fields(items as { [k: string]: Json }[], `${at}.${name}`);
    const first = ['label', 'name', 'who', 'amount', 'text'].find((k) => inside.some((f) => f.name === k));
    return { ...base, label: call(name), widget: 'list', collapsed: true, ...(first ? { summary: `{{${first}}}` } : {}), fields: inside };
  }
  return { ...base, label: at.endsWith('.fixed') ? `Link: ${String((v as { [k: string]: Json }).label)}` : call(name), widget: 'object', collapsed: true, fields: fields(all as { [k: string]: Json }[], `${at}.${name}`) };
}
const fields = (entries: { [k: string]: Json }[], at: string): Field[] =>
  [...new Set(entries.flatMap((e) => Object.keys(e)))].filter((k) => !k.startsWith('_')).map((k) => {
    const has = entries.filter((e) => k in e).map((e) => e[k]);
    return field(k, has, has.length === entries.length && !has.some((x) => x === ''), at);
  });

export const GET: APIRoute = async ({ site }) => {
  // Placeholder on purpose: the demo must never point the CMS at the shared
  // Elf Days repo. ESC sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/elsistema-site');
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
  const order = ['home', 'what-we-do', 'after-school-music', 'early-childhood-music', 'summer-programs', 'concerts-events'];
  const rank = (n: string) => (order.indexOf(n) + 1 || 99);
  const label = (n: string) => (n === 'home' ? 'Home page' : `${String(pages[n].heading ?? pages[n].title)} (/${n})`);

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
        description: 'An event moves from Upcoming Events to past events by itself once it ends (Denver time). No rebuild is needed. Its address is /concerts-events/ and its file name.',
        summary: '{{start}}: {{title}}', sortable_fields: ['start', 'title'],
        fields: [
          text('title', 'Title'),
          { name: 'start', label: 'Starts, Denver time', ...clock },
          { name: 'end', label: 'Ends, Denver time', ...clock },
          maybe('place', 'Place'),
          maybe('address', 'Street address'),
          { name: 'home', label: 'Show it on the home page', widget: 'boolean', default: false, required: false },
          maybe('more', 'A page with more about it (/summer-programs#festival). Leave it empty and the event gets a page of its own.', { pattern: ['^(/[a-z0-9-]+(#[a-z0-9-]+)?)?$', 'Write a page like /summer-programs or /summer-programs#festival'] }),
          maybe('description', 'One or two sentences for search engines', { widget: 'text' }),
          { name: 'photos', label: 'Photos', widget: 'list', required: false, summary: '{{alt}}', fields: [photo(true), text('alt', ALT)] },
          { name: 'body', label: 'About the event', widget: 'markdown', required: false, modes: ['rich_text', 'raw'], buttons: ['bold', 'italic', 'link', 'heading-two', 'bulleted-list', 'numbered-list'], editor_components: [] },
        ],
      },
      {
        name: 'people', label: 'Staff, faculty, and board', label_singular: 'Person', folder: `${c}/people`, identifier_field: 'name', ...folder,
        summary: '{{name}}: {{role}}', sortable_fields: ['order', 'name'],
        view_filters: ['staff', 'faculty', 'board'].map((l) => ({ label: l[0].toUpperCase() + l.slice(1), field: 'list', pattern: l })),
        fields: [
          text('name', 'Name'),
          text('role', 'Title'),
          { name: 'list', label: 'Page', widget: 'select', options: [{ label: 'Staff (/staff)', value: 'staff' }, { label: 'Faculty (/faculty)', value: 'faculty' }, { label: 'Board (/board)', value: 'board' }] },
          { name: 'order', label: 'Order on the page (lower numbers first)', widget: 'number', value_type: 'int' },
          { name: 'work', label: 'Where they work, for board members', widget: 'list', required: false, field: { name: 'line', label: 'Line', widget: 'string' } },
          photo(false),
          maybe('photoAlt', ALT),
          maybe('photoPos', 'Part of the photo to keep in view, across and down (50% 20%)'),
          { name: 'body', label: 'Bio', widget: 'markdown', required: false, modes: ['rich_text', 'raw'], buttons: ['bold', 'italic', 'link', 'bulleted-list'], editor_components: [] },
        ],
      },
      { name: 'pages', label: 'Pages', editor: { preview: false }, description: 'Every other page. A page’s address is fixed, so old links keep working.', files: Object.keys(pages).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)).map((n) => file('pages', n, label(n), pages[n])) },
      { name: 'settings', label: 'Contact details, forms, newsletters, and reports', editor: { preview: false }, files: [file('settings', 'site', 'Contact details, hours, forms, and outside links', settings.site), file('settings', 'documents', 'Newsletters and annual reports', settings.documents)] },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
