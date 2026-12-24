import type { APIRoute } from 'astro';

export const prerender = false;

const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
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
media_folder: ${q(p('public/photos'))}
public_folder: "/photos"
collections:
  - name: settings
    label: Site Settings & Content
    files:
      - name: site
        label: Site Contact & Links
        file: ${q(p('src/content/site.json'))}
        fields:
          - { label: Organization Name, name: name, widget: string }
          - { label: Address, name: address, widget: string }
          - { label: Phone, name: phone, widget: string }
          - { label: Office Hours, name: hours, widget: string }
      - name: home
        label: Homepage Copy
        file: ${q(p('src/content/home.json'))}
        fields:
          - label: Hero
            name: hero
            widget: object
            fields:
              - { label: Line 1, name: line1, widget: string }
              - { label: Line 2, name: line2, widget: string }
              - { label: Continuation, name: continuation, widget: string }
      - name: events
        label: Trainings & Session Schedule
        file: ${q(p('src/content/events.json'))}
        fields:
          - { label: Session Note, name: sessionNote, widget: text }
          - label: Upcoming Trainings (auto-hide after date)
            name: trainings
            widget: list
            fields:
              - { label: Title, name: title, widget: string }
              - { label: Date Label, name: dateLabel, widget: string }
              - { label: Time, name: time, widget: string }
              - { label: Hide After (YYYY-MM-DD), name: until, widget: string }
              - { label: Details, name: details, widget: text }
      - name: herd
        label: Active Therapy Herd
        file: ${q(p('src/content/herd.json'))}
        fields:
          - { label: Intro, name: intro, widget: text }
          - { label: Care Summary, name: care, widget: text }
          - label: Horses
            name: horses
            widget: list
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Breed, name: breed, widget: string }
              - { label: Color, name: color, widget: string }
              - { label: Size, name: size, widget: string, required: false }
              - { label: Sponsor, name: sponsor, widget: string }
              - { label: Bio, name: bio, widget: text }
      - name: sanctuary
        label: Retired Horse Sanctuary
        file: ${q(p('src/content/sanctuary.json'))}
        fields:
          - { label: Intro, name: intro, widget: text }
          - { label: Accreditation, name: accreditation, widget: text }
      - name: team
        label: Staff, Instructors, & Therapists
        file: ${q(p('src/content/team.json'))}
        fields:
          - label: Staff
            name: staff
            widget: list
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Role, name: role, widget: string }
              - { label: Bio, name: bio, widget: text }
          - label: Certified Instructors
            name: instructors
            widget: list
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Role, name: role, widget: string }
              - { label: Bio, name: bio, widget: text }
          - label: Therapists
            name: therapists
            widget: list
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Role, name: role, widget: string }
              - { label: Bio, name: bio, widget: text }
`;

  return new Response(yaml, {
    headers: {
      'Content-Type': 'text/yaml; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
};
