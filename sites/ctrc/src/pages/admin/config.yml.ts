import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const repo = (process.env.CMS_REPO || '').trim();
  const branch = (process.env.CMS_BRANCH || 'main').trim();
  const prefix = (process.env.CMS_PATH_PREFIX || '').replace(/^\/+|\/+$/g, '');
  const p = (rel: string) => (prefix ? `${prefix}/${rel}` : rel);
  const origin = (process.env.SITE_URL || url.origin).replace(/\/$/, '');

  const backend = repo
    ? `backend:\n  name: github\n  repo: ${repo}\n  branch: ${branch}\n  base_url: ${origin}\n  auth_endpoint: api/auth`
    : `backend:\n  name: test-repo`;

  const yaml = `${backend}
media_folder: "${p('public/photos')}"
public_folder: "/photos"
collections:
  - name: settings
    label: Site Settings & Content
    files:
      - name: site
        label: Site Contact & Links
        file: "${p('src/content/site.json')}"
        fields:
          - { label: Organization Name, name: name, widget: string }
          - { label: Address, name: address, widget: string }
          - { label: Phone, name: phone, widget: string }
          - { label: Office Hours, name: hours, widget: string }
      - name: home
        label: Homepage Copy
        file: "${p('src/content/home.json')}"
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
        file: "${p('src/content/events.json')}"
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
        file: "${p('src/content/herd.json')}"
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
        file: "${p('src/content/sanctuary.json')}"
        fields:
          - { label: Intro, name: intro, widget: text }
          - { label: Accreditation, name: accreditation, widget: text }
      - name: stories
        label: Stories from the Saddle
        file: "${p('src/content/stories.json')}"
        fields:
          - { label: Title, name: title, widget: string }
`;

  return new Response(yaml, {
    headers: {
      'Content-Type': 'text/yaml; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
};
