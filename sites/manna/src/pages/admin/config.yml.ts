import type { APIRoute } from 'astro';

export const prerender = false;

const REPO_RE = /^(?!\.{1,2}\/)[A-Za-z0-9_.-]+\/(?!\.{1,2}$)[A-Za-z0-9_.-]+$/;
const BRANCH_RE = /^[A-Za-z0-9._/-]+$/;
const PREFIX_RE = /^[A-Za-z0-9._/-]*$/;

function q(val: string): string {
  return JSON.stringify(val);
}

function isPreviewHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return h === 'elf.rolln.ai' || h.endsWith('.elf.rolln.ai') || h.endsWith('.vercel.app');
}

export const GET: APIRoute = ({ url }) => {
  const rawRepo = (process.env.CMS_REPO || '').trim();
  const rawBranch = (process.env.CMS_BRANCH || 'main').trim();
  const rawPrefix = (process.env.CMS_PATH_PREFIX || '').replace(/^\/+|\/+$/g, '');
  const rawSiteUrl = (process.env.SITE_URL || '').trim();

  const repoValid = REPO_RE.test(rawRepo) && rawRepo.toLowerCase() !== 'rolln-ai/elf';
  const branchValid = BRANCH_RE.test(rawBranch) && !rawBranch.includes('..') && !rawBranch.startsWith('/');
  const prefixValid = PREFIX_RE.test(rawPrefix) && !rawPrefix.includes('..');

  let origin = '';
  if (rawSiteUrl) {
    try {
      const parsed = new URL(rawSiteUrl);
      if (parsed.protocol === 'https:' && !isPreviewHost(parsed.hostname) && !isPreviewHost(url.hostname)) {
        origin = parsed.origin;
      }
    } catch {
      origin = '';
    }
  }

  const branch = branchValid ? rawBranch : 'main';
  const prefix = prefixValid ? rawPrefix : '';
  const p = (rel: string) => (prefix ? `${prefix}/${rel}` : rel);

  const backend =
    repoValid && origin
      ? `backend:\n  name: github\n  repo: ${q(rawRepo)}\n  branch: ${q(branch)}\n  base_url: ${q(origin)}\n  auth_endpoint: "api/auth"`
      : `backend:\n  name: test-repo`;

  const yaml = `${backend}
media_folder: ${q(p('public/images/uploads'))}
public_folder: "/images/uploads"
collections:
  - name: settings
    label: Site and pages
    files:
      - name: site
        label: Contact, hours, and links
        file: ${q(p('src/content/site.json'))}
        fields:
          - { label: Address, name: address, widget: string }
          - { label: Short address, name: shortAddress, widget: string }
          - { label: Mailing address, name: mailing, widget: string }
          - { label: Phone, name: phone, widget: string }
          - { label: Phone link (tel:), name: phoneHref, widget: string }
          - label: Hours
            name: hours
            widget: object
            fields:
              - { label: Take-out window, name: takeOut, widget: string }
              - { label: Community fridge, name: fridge, widget: string }
              - { label: Community pavilion, name: pavilion, widget: string }
              - { label: Resource Center and Food Market (one line), name: resourceCenter, widget: string }
              - label: Resource Center by day
                name: resourceCenterDays
                widget: list
                fields:
                  - { label: Day, name: day, widget: string }
                  - { label: Hours, name: hours, widget: string }
      - name: home
        label: Home page
        file: ${q(p('src/content/home.json'))}
        fields:
          - label: First screen
            name: hero
            widget: object
            fields:
              - { label: Headline, name: title, widget: string }
              - { label: Menu line, name: rowItem, widget: string }
              - { label: Menu line ending, name: rowPrice, widget: string }
          - { label: Menu heading, name: menuTitle, widget: string }
          - label: Resource Center block
            name: help
            widget: object
            fields:
              - { label: Heading, name: title, widget: string }
              - { label: Lead, name: lead, widget: text }
              - { label: Text, name: body, widget: text }
          - label: Garden block
            name: garden
            widget: object
            fields:
              - { label: Heading, name: title, widget: string }
              - { label: Lead, name: lead, widget: text }
          - label: Giving block
            name: give
            widget: object
            fields:
              - { label: Heading, name: title, widget: string }
          - label: Volunteer block
            name: volunteer
            widget: object
            fields:
              - { label: Heading, name: title, widget: string }
              - { label: Lead, name: lead, widget: text }
              - { label: Note, name: note, widget: text }
      - name: gifts
        label: What a gift does
        file: ${q(p('src/content/gifts.json'))}
        fields:
          - { label: Intro, name: intro, widget: string }
          - label: Gifts
            name: gifts
            widget: list
            fields:
              - { label: Amount, name: amount, widget: string }
              - { label: What it does, name: does, widget: text }
              - { label: Show on home page, name: home, widget: boolean, default: false }
  - name: updates
    label: Events and news
    files:
      - name: events
        label: Events
        file: ${q(p('src/content/events.json'))}
        fields:
          - { label: Intro, name: intro, widget: string }
          - label: Events (each hides itself the day after its end date)
            name: events
            widget: list
            fields:
              - { label: Title, name: title, widget: string }
              - { label: Heading, name: heading, widget: string }
              - { label: When, name: when, widget: string }
              - { label: Short when (home page), name: short, widget: string }
              - { label: Where, name: where, widget: string }
              - { label: Hide after (YYYY-MM-DD, empty for weekly events), name: until, widget: string, required: false }
              - { label: Paragraphs, name: body, widget: list, field: { label: Paragraph, name: p, widget: text } }
      - name: news
        label: News
        file: ${q(p('src/content/news.json'))}
        fields:
          - label: News (the first item shows on the home page)
            name: items
            widget: list
            fields:
              - { label: Title, name: title, widget: string }
              - { label: Date (YYYY-MM-DD), name: date, widget: string, required: false }
              - { label: Hide after (YYYY-MM-DD), name: until, widget: string, required: false }
              - { label: Text, name: body, widget: text }
              - { label: Link, name: href, widget: string }
              - { label: Link text, name: linkLabel, widget: string }
  - name: partners
    label: Supporters and partners
    files:
      - name: supporters
        label: Our Supporters logos
        file: ${q(p('src/content/supporters.json'))}
        fields:
          - label: Corporate sponsors
            name: corporate
            widget: list
            fields:
              - { label: Organization name (alt text), name: name, widget: string }
              - { label: Logo, name: image, widget: image }
              - { label: Width (px), name: width, widget: number }
              - { label: Height (px), name: height, widget: number }
              - { label: Website (optional), name: href, widget: string, required: false }
          - label: Team Up
            name: teamUp
            widget: list
            fields:
              - { label: Organization name (alt text), name: name, widget: string }
              - { label: Logo, name: image, widget: image }
              - { label: Width (px), name: width, widget: number }
              - { label: Height (px), name: height, widget: number }
              - { label: Website (optional), name: href, widget: string, required: false }
          - label: Funders
            name: funders
            widget: list
            fields:
              - { label: Organization name (alt text), name: name, widget: string }
              - { label: Logo, name: image, widget: image }
              - { label: Width (px), name: width, widget: number }
              - { label: Height (px), name: height, widget: number }
              - { label: Website (optional), name: href, widget: string, required: false }
          - label: Tour de Farms sponsors
            name: tourDeFarms
            widget: list
            fields:
              - { label: Organization name (alt text), name: name, widget: string }
              - { label: Logo, name: image, widget: image }
              - { label: Width (px), name: width, widget: number }
              - { label: Height (px), name: height, widget: number }
              - { label: Website (optional), name: href, widget: string, required: false }
`;

  return new Response(yaml, {
    headers: {
      'Content-Type': 'text/yaml; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
};
