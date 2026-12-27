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
        label: Address, phone, links, and contact topics
        file: ${q(p('src/content/site.json'))}
        fields:
          - { label: Street, name: street, widget: string }
          - { label: City and ZIP, name: city, widget: string }
          - label: Links (the build checks these against scripts/check-destinations.mjs)
            name: links
            widget: object
            fields:
              - { label: "Donate", name: donate, widget: string }
              - { label: "Mail-in donation form", name: donateByMail, widget: string }
              - { label: "Member login", name: memberLogin, widget: string }
              - { label: "Trail reports", name: conditions, widget: string }
              - { label: "Facebook", name: facebook, widget: string }
              - { label: "Instagram", name: instagram, widget: string }
              - { label: "IRS Form 990", name: form990, widget: string }
              - { label: "Forest Service", name: forestService, widget: string }
              - { label: "Official site", name: officialSite, widget: string }
          - label: USFS Visitor Center
            name: visitorCenter
            widget: object
            fields:
              - { label: "Phone", name: phone, widget: string }
              - { label: "Phone link (tel:)", name: phoneHref, widget: string }
          - { label: Preview note, name: demoNote, widget: hidden }
          - label: Contact topics
            name: topics
            widget: list
            summary: "{{fields.label}}"
            fields:
              - { label: "ID (used in the page address, don't change)", name: id, widget: string }
              - { label: "Label", name: label, widget: string }
              - { label: "Text above the form", name: lead, widget: text, required: false }
      - name: events
        label: Events
        file: ${q(p('src/content/events.json'))}
        fields:
          - label: Events
            name: events
            widget: list
            summary: "{{fields.date}} {{fields.title}}"
            fields:
              - { label: "ID (used nowhere on the page)", name: slug, widget: string }
              - { label: "Title", name: title, widget: string }
              - { label: "Category", name: category, widget: string }
              - { label: "Date (YYYY-MM-DD)", name: date, widget: string }
              - { label: "Start (24-hour, 19:00)", name: start, widget: string }
              - { label: "End (24-hour, 20:30)", name: end, widget: string }
              - { label: "Place", name: place, widget: string }
      - name: board
        label: Boards and committees
        file: ${q(p('src/content/board.json'))}
        fields:
          - { label: "Governing board: name, then role", name: governing, widget: list, field: { label: Person, name: person, widget: list, field: { label: Text, name: text, widget: string, required: false } } }
          - { label: Advisory board, name: advisory, widget: list, field: { label: Name, name: name, widget: string } }
          - { label: "Committees: name, then who leads it", name: committees, widget: list, field: { label: Committee, name: committee, widget: list, field: { label: Text, name: text, widget: string } } }
      - name: documents
        label: Newsletters, fact sheets, and board documents (newest first)
        file: ${q(p('src/content/documents.json'))}
        fields:
${[['governing', 'Governing documents'], ['annual', 'Annual meeting minutes'], ['newsletters', 'Poudre Trails newsletters'], ['clrd', 'Ranger District newsletters'], ['factSheets', 'Fact sheets']].map(([name, label]) => `          - label: ${label}
            name: ${name}
            widget: list
            summary: "{{fields.label}}"
            fields:
              - { label: Label, name: label, widget: string }
              - { label: PDF address, name: href, widget: string }`).join('\n')}
          - label: Board meetings
            name: board
            widget: list
            summary: "{{fields.month}}"
            fields:
              - { label: "Month key (YYYY-MM)", name: key, widget: string }
              - { label: Month, name: month, widget: string }
              - { label: Note, name: note, widget: string, required: false }
              - label: Documents
                name: docs
                widget: list
                required: false
                fields:
                  - { label: Label, name: label, widget: string }
                  - { label: PDF address, name: href, widget: string }
  - name: news
    label: News
    folder: ${q(p('src/content/news'))}
    create: true
    slug: "{{slug}}"
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Date, name: date, widget: datetime }
      - { label: "Old address (imported posts only)", name: oldPath, widget: hidden, required: false }
      - { label: "Lead picture (imported posts only)", name: lead, widget: hidden, required: false }
      - { label: Text, name: body, widget: markdown }
`;

  return new Response(yaml, {
    headers: {
      'Content-Type': 'text/yaml; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
};
