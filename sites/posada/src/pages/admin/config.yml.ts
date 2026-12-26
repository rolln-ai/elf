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
  - name: content
    label: Website content
    files:
      - name: site
        label: Phone, hours, and links
        file: ${q(p('src/content/site.json'))}
        fields:
          - { label: Phone, name: phone, widget: string }
          - { label: "Phone link (tel:)", name: phoneHref, widget: string }
          - { label: Street, name: street, widget: string }
          - { label: City and ZIP, name: city, widget: string }
          - { label: Office hours, name: hours, widget: string }
          - label: Tax credit contact
            name: taxCredit
            widget: object
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Phone and extension, name: phone, widget: string }
              - { label: "Phone link (tel:)", name: phoneHref, widget: string }
              - { label: Email, name: email, widget: string }
          - label: Links (the build checks these against scripts/check-destinations.mjs)
            name: links
            widget: object
            fields:
              - { label: Donate, name: donate, widget: string }
              - { label: Back-to-School registry, name: registry, widget: string }
              - { label: State tax credit page, name: taxCredit, widget: string }
              - { label: Facebook, name: facebook, widget: string }
              - { label: Director video, name: directorVideo, widget: string }
              - { label: Map, name: maps, widget: string }
              - { label: Official site, name: officialSite, widget: string }
          - label: Message form topics
            name: topics
            widget: list
            fields:
              - { label: "ID (used in links, don't change)", name: id, widget: string }
              - { label: Label, name: label, widget: string }
          - label: Annual reports, newest first
            name: reports
            widget: list
            fields:
              - { label: Year, name: year, widget: string }
              - { label: PDF address, name: href, widget: string }
          - label: Preview note
            name: demoNote
            widget: hidden
      - name: communities
        label: Housing communities
        file: ${q(p('src/content/communities.json'))}
        fields:
          - label: Communities
            name: communities
            widget: list
            summary: "{{fields.name}}"
            fields:
              - { label: "ID (used in links, don't change)", name: id, widget: string }
              - { label: Name, name: name, widget: string }
              - { label: One line, name: short, widget: string }
              - { label: "Photo name (see docs/photos.md)", name: photo, widget: string, required: false }
              - { label: Photo description, name: alt, widget: string, required: false }
              - { label: Paragraphs, name: text, widget: list, field: { label: Paragraph, name: p, widget: text } }
              - { label: Upgrades, name: upgrades, widget: list, required: false, field: { label: Upgrade, name: u, widget: string } }
      - name: events
        label: Community events
        file: ${q(p('src/content/events.json'))}
        fields:
          - { label: Intro, name: intro, widget: string }
          - { label: "Status line (for example, the next date)", name: status, widget: string }
          - label: Events
            name: events
            widget: list
            summary: "{{fields.name}}"
            fields:
              - { label: "ID (used in links, don't change)", name: id, widget: string }
              - { label: Name, name: name, widget: string }
              - { label: Short name (home page), name: homeName, widget: string }
              - { label: One line (home page), name: short, widget: string }
              - { label: Description, name: text, widget: text }
      - name: items
        label: Items to give
        file: ${q(p('src/content/items.json'))}
        fields:
          - { label: Intro, name: intro, widget: text }
          - label: Lists
            name: lists
            widget: list
            summary: "{{fields.name}}"
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Items, name: items, widget: list, field: { label: Item, name: item, widget: string } }
      - name: team
        label: Staff and board
        file: ${q(p('src/content/team.json'))}
        fields:
${['staff', 'board'].map((k) => `          - label: ${k === 'staff' ? 'Staff' : 'Board'}
            name: ${k}
            widget: list
            summary: "{{fields.title}}"
            fields:
              - { label: Group, name: title, widget: string }
              - label: People
                name: people
                widget: list
                summary: "{{fields.name}}"
                fields:
                  - { label: Name, name: name, widget: string }
                  - { label: Role, name: role, widget: string }
                  - { label: "Portrait (file name in public/images/people, without .webp)", name: photo, widget: string }
                  - { label: Bio, name: bio, widget: text }`).join('\n')}
`;

  return new Response(yaml, {
    headers: {
      'Content-Type': 'text/yaml; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
};
