// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. Pages, posts, articles, events, and the
// team match src/content.config.ts. The fields for the
// settings files are read from the JSON files themselves, so a page never holds
// words the editor cannot reach; the names below say what each field is.
// scripts/check-cms.mjs stops the build when the two drift apart.
// The output is JSON, which is also valid YAML.
import type { APIRoute } from 'astro';
import { pinned } from '../../lib/links';

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;
type Field = Record<string, unknown>;
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const load = (files: Record<string, unknown>) => Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.json$/g, ''), v as { [k: string]: Json }]));
const settings = load(import.meta.glob('../../content/settings/*.json', { eager: true, import: 'default' }));

const quote = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (url: string) => [`^${quote(url)}$`, `This link is pinned to ${url}. A change needs a code review (src/lib/link-hosts.json).`];
const PHONE = ['^[0-9]{3}-[0-9]{3}-[0-9]{4}$', 'Write it like 719-207-2209'];
const MAYBE_PHONE = ['^([0-9]{3}-[0-9]{3}-[0-9]{4})?$', 'Write it like 719-207-2209, or leave it empty'];
const MAIL = ['^[A-Za-z0-9._%+-]+@[Cc]olorado[Ff]arm[Tt]o[Tt]able\\.org$', 'Use an address at coloradofarmtotable.org'];
const MAYBE_MAIL = ['^([A-Za-z0-9._%+-]+@[Cc]olorado[Ff]arm[Tt]o[Tt]able\\.org)?$', 'Use an address at coloradofarmtotable.org, or leave it empty'];
const DATE = ['^[0-9]{4}-[0-9]{2}-[0-9]{2}$', 'Write a date like 2026-11-09'];
const HREF = ['^(/|/[a-z0-9-]+(/[a-z0-9-]+)*(#[a-z0-9-]+)?|#[a-z0-9-]+|/_files/ugd/[A-Za-z0-9_.-]+\\.pdf|pinned:(donate|campaign|organization|volunteer)|mailto:[A-Za-z0-9._+-]+@coloradofarmtotable\\.org(\\?subject=[A-Za-z0-9%._~-]*)?|tel:\\+1[0-9]{10}|https://[^\\s]+)$', 'Write a page like /about, a PDF like /_files/ugd/file.pdf, Donate as pinned:donate, the tractor campaign as pinned:campaign, the Colorado Gives organization page as pinned:organization, volunteer sign-up as pinned:volunteer, an email like mailto:info@coloradofarmtotable.org, or a full https address on a site listed in src/lib/link-hosts.json'];
const LINK = 'Where it goes: a page on this site (/about), a PDF (/_files/ugd/file.pdf), Donate (pinned:donate), the tractor campaign (pinned:campaign), volunteer sign-up (pinned:volunteer), an email at coloradofarmtotable.org, or an https address on a site listed in src/lib/link-hosts.json';
const ALT = 'What the photo shows, for people who cannot see it';
const BODY = { widget: 'markdown', modes: ['rich_text', 'raw'], buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list'], editor_components: [] };

// What each settings field is called in the editor. A name that ends in Heading,
// Text, Photo, Alt, Link, Label, or Name is built from the part before it.
const NAMES: Record<string, string> = {
  title: 'Page title (the browser tab and search engines)', description: 'One or two sentences for search engines', heading: 'Heading', text: 'Text', intro: 'The line under the poster', lede: 'First paragraph',
  label: 'Words on the link', href: 'Where it goes', name: 'Name', legalName: 'Legal name', short: 'Short name', pageTitle: 'Home page title', mission: 'Mission', note: 'Note', items: 'Items', id: 'Name used in addresses',
  mailing: 'Mailing address, as one line (footer)', street: 'PO Box', city: 'City', region: 'State', regionCode: 'State code', zip: 'ZIP', phone: 'Phone', email: 'Email', emailSubject: 'Email subject line',
  farm: 'The farm, as the footer link names it', farmLine: 'How to find the farm', greenhouseLine: 'How to find the greenhouse', tagline: 'Tagline (the band above the footer)', since: 'Since',
  links: 'Outside links', donate: 'Donate on Colorado Gives (pinned: a change needs a code review)', campaign: 'The tractor campaign on Colorado Gives (pinned: a change needs a code review)', organization: 'The Colorado Gives organization page, for the Harvest Circle (pinned: a change needs a code review)', volunteer: 'Volunteer sign-up on Chaffee Volunteers (pinned: a change needs a code review)', map: 'The farm on Google Maps', video: 'The video on YouTube', facebook: 'Facebook', instagram: 'Instagram',
  headlineFirst: 'Poster headline, top line', headlineLast: 'Poster headline, bottom line', hero: 'Poster', tractor: 'Tractor link', video_: 'Video', impact: 'Impact', partners: 'Partners', history: 'History', volunteerHeadingFirst: 'Volunteer heading, first part', volunteerHeadingLast: 'Volunteer heading, second part', join: 'Join', joinHeading: 'Join heading', joinText: 'Join text', spanish: 'En español link',
  photo: 'Photo', goal: 'Goal', button: 'Button', letter: 'T.J.’s letter', levels: 'Gift levels', amount: 'Amount', season: 'The season', shifts: 'Shift times', bring: 'What to bring', ages: 'Ages', harvestQuestion: 'Question: when you harvest', timeQuestion: 'Question: what time you start', bringQuestion: 'Question: what to bring', signup: 'Sign-up',
  src: 'Photo', alt: ALT, photos: 'Photos', instagram: 'Instagram link', yearHeading: 'The year (heading)', year: 'The year in sentences', quote: 'Quote (word for word, never beside someone else’s photo)', quoteName: 'Who said it', names: 'Names (a line break starts a second line)', gift: 'Gift sizes', checksText: 'Giving by check or cash', reportsLabel: 'Link to the annual reports: words', position: 'Where the crop keeps its subject (50% 30%)',
  categories: 'Categories', tags: 'Tags', groups: 'Groups', people: 'Names', gifts: 'Gift sizes', circle: 'Harvest Circle', checks: 'Giving by check', reports: 'Annual reports', file: 'PDF (/_files/ugd/name.pdf)', year: 'Year', price: 'Price, as written', contact: 'Contact line', listing: 'Listing', lines: 'Lines',
};
const PART: Record<string, string> = { Heading: 'heading', Text: 'text', Photo: 'photo', Alt: ALT.toLowerCase(), Name: 'name', Link: 'link', Label: 'words on the link' };
function call(key: string): string {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const m = /^(.+?)(Heading|Text|Photo|Alt|Name|Link|Label)$/.exec(key);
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
  // Elf Days repo. CFTT sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/farmtotable-site');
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
  const SETTING_LABELS: Record<string, string> = { site: 'Contacts and footer: address, phone, email, tagline, and outside links', home: 'Home page', campaign: 'Tractor campaign', volunteer: 'Volunteer info', categories: 'Blog categories and tags', partners: 'Partners and contributors', giving: 'Giving: gift sizes, the Harvest Circle, and the mailing address', reports: 'Annual reports', equipment: 'Equipment for sale' };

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
        name: 'pages', label: 'Pages', label_singular: 'Page', folder: `${c}/pages`, identifier_field: 'title', ...folder, create: false, delete: false,
        description: 'About, Our Impact, Volunteer, Colorado Gives Day, Contact, and CFTT’s other pages. Each "## Heading" in the text starts a section; a section with a photo becomes a story row. A page’s address is its file name, so old links keep working.',
        summary: '{{title}}',
        fields: [
          text('title', 'Page title (the browser tab and search engines)'), maybe('heading', 'Heading, if not the title'),
          { name: 'ground', label: 'Head ground', widget: 'select', options: [{ label: 'Corn', value: 'corn' }, { label: 'Paper', value: 'paper' }, { label: 'Red Dirt', value: 'dirt' }, { label: 'Ink', value: 'ink' }], default: 'corn' },
          { name: 'split', label: 'Split headline around the photo (Volunteer and the tractor campaign only)', widget: 'object', required: false, collapsed: true, fields: [text('first', 'Top line'), text('last', 'Bottom line')] },
          maybe('lede', 'First paragraph', { widget: 'text' }), maybe('description', 'One or two sentences for search engines', { widget: 'text' }),
          photo(false), maybe('photoAlt', ALT), maybe('position', 'Where the crop keeps its subject (50% 30%)'),
          { name: 'actions', label: 'Links under the head (the first is a button)', widget: 'list', required: false, collapsed: true, summary: '{{label}}', fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF }), { name: 'lang', label: 'Language of the words, if not the page’s', widget: 'select', required: false, options: [{ label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }] }] },
          { name: 'fixed', label: 'Link to CFTT’s live form page (newsletter, contact, or board; a change needs a code review)', widget: 'object', required: false, collapsed: true, fields: [{ name: 'name', label: 'Which', widget: 'select', options: ['newsletter', 'contact', 'board'] }, text('label', 'Words on the link')] },
          { name: 'lang', label: 'Language of the text', widget: 'select', options: [{ label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }], default: 'en' },
          { name: 'altLang', label: 'Language of the photo descriptions, if not the text’s', widget: 'select', required: false, options: [{ label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }] },
          { name: 'body', label: 'Text (Markdown: "## " starts a section)', required: false, ...BODY },
        ],
      },
      {
        name: 'posts', label: 'Blog posts', label_singular: 'Post', folder: `${c}/posts`, identifier_field: 'title', ...folder,
        description: 'A blog post. Its address is /post/ and its file name.',
        summary: '{{date}}: {{title}}', sortable_fields: ['date', 'title'],
        fields: [
          text('title', 'Title'), text('date', 'Date (2026-11-09)', { pattern: DATE }), maybe('updated', 'Updated (2026-11-12)', { pattern: ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', 'Write a date like 2026-11-12, or leave it empty'] }),
          text('author', 'Author', { default: 'Colorado Farm to Table' }),
          { name: 'categories', label: 'Categories', widget: 'select', multiple: true, required: false, options: (settings.categories.categories as { id: string; label: string }[]).map((x) => ({ label: x.label, value: x.id })) },
          { name: 'tags', label: 'Tags', widget: 'select', multiple: true, required: false, options: (settings.categories.tags as { id: string; label: string }[]).map((x) => ({ label: x.label, value: x.id })) },
          maybe('description', 'One or two sentences for search engines', { widget: 'text' }),
          photo(false, 'cover', 'Cover photo'), maybe('coverAlt', ALT), maybe('coverPosition', 'Where the crop keeps its subject (50% 30%)'),
          flag('campaign', 'End with the tractor campaign’s Donate Now button'),
          { name: 'body', label: 'Text', required: false, ...BODY },
        ],
      },
      {
        name: 'articles', label: 'Newsletter articles and committees', label_singular: 'Article', folder: `${c}/articles`, identifier_field: 'title', ...folder,
        description: 'A newsletter article, an issue’s contents page, or a committee page, each at its own address (/august-19-2023). Issues are listed on Newsletter Articles, newest first.',
        summary: '{{kind}}: {{title}}', sortable_fields: ['date', 'title'],
        fields: [
          text('title', 'Title'),
          maybe('heading', 'The heading at the top, if it differs from the title'),
          { name: 'kind', label: 'Kind', widget: 'select', options: [{ label: 'Article', value: 'article' }, { label: 'Issue contents', value: 'issue' }, { label: 'Committee', value: 'committee' }], default: 'article' },
          maybe('date', 'The issue’s date (2024-03-18)', { pattern: ['^([0-9]{4}-[0-9]{2}-[0-9]{2})?$', 'Write a date like 2024-03-18, or leave it empty'] }),
          maybe('issue', 'The issue that carried it, by its address (/march-18-2024)', { pattern: ['^(/[a-z0-9-]+)?$', 'Write it like /march-18-2024'] }),
          maybe('description', 'One or two sentences for search engines', { widget: 'text' }), maybe('note', 'A dated note at the top, for a page that is out of date'),
          { name: 'noteLink', label: 'Where to go instead (a link under the note)', widget: 'object', required: false, collapsed: true, fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF })] },
          photo(false), maybe('photoAlt', ALT),
          { name: 'contents', label: 'An issue’s contents, in order', widget: 'list', required: false, collapsed: true, summary: '{{label}}', fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF })] },
          { name: 'body', label: 'Text', required: false, ...BODY },
        ],
      },
      {
        name: 'events', label: 'Events', label_singular: 'Event', folder: `${c}/events`, identifier_field: 'title', ...folder,
        description: 'One event on /events. It leaves the page by itself once it ends (Salida time); no rebuild is needed. When none are left, the page says so.',
        summary: '{{start}}: {{title}}', sortable_fields: ['start', 'title'],
        fields: [
          text('title', 'Title'),
          { name: 'start', label: 'Starts, Salida time', ...clock },
          { name: 'end', label: 'Ends, Salida time', ...clock },
          flag('allDay', 'All day (the hours are not set)'),
          maybe('place', 'Place'), maybe('summary', 'One line about it', { widget: 'text' }),
          { name: 'link', label: 'Link', widget: 'object', required: false, collapsed: true, fields: [text('label', 'Words on the link'), text('href', LINK, { pattern: HREF })] },
          { name: 'body', label: 'About the event', required: false, ...BODY },
        ],
      },
      {
        name: 'team', label: 'Team and board', label_singular: 'Person', folder: `${c}/team`, identifier_field: 'name', ...folder,
        description: 'One person on Our Team. Name people only as CFTT names them.',
        summary: '{{group}}: {{name}}', sortable_fields: ['order', 'name'],
        fields: [
          text('name', 'Name'), text('heading', 'Heading, as CFTT writes it'), text('role', 'Title'),
          { name: 'group', label: 'Group', widget: 'select', options: [{ label: 'Staff', value: 'staff' }, { label: 'Board', value: 'board' }] },
          num('order', 'Order in its group (lower numbers first)'), photo(false), maybe('photoAlt', ALT),
          { name: 'body', label: 'Bio', required: false, ...BODY },
        ],
      },
      { name: 'settings', label: 'Settings: contacts and footer, home page, campaign, giving, and more', editor: { preview: false }, files: Object.keys(settings).sort().map((n) => ({ name: n, label: SETTING_LABELS[n] ?? n, file: `${c}/settings/${n}.json`, fields: fields([settings[n]], n) })) },
    ],
  };
  return new Response(`# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.\n${JSON.stringify(config, null, 1)}\n`, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
};
