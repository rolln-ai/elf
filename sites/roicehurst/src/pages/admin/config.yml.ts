// Decap CMS config, generated at build time so the repository, branch, and
// folder can change per deployment. Collections match src/content.config.ts
// and the settings files in src/content/settings/.
import type { APIRoute } from 'astro';
import { photos, pairs } from '../../lib/photos';

const env = (k: string, d = '') => (process.env[k] ?? import.meta.env[k] ?? d) as string;

export const GET: APIRoute = ({ site }) => {
  // Placeholder on purpose: the demo must never point the CMS at the shared
  // Elf Days repo. Roice-Hurst sets CMS_REPO to its own repository (HANDOFF.md).
  const repo = env('CMS_REPO', 'CMS_REPO_NOT_SET/roicehurst-site');
  const branch = env('CMS_BRANCH', 'main');
  const p = env('CMS_PATH_PREFIX', '').replace(/^\/+/, '').replace(/\/?$/, '/').replace(/^\/$/, '');
  const base = (site?.origin ?? 'http://localhost:4321').replace(/\/$/, '');
  const c = `${p}src/content`;
  const list = (o: Record<string, unknown>) => Object.keys(o).sort().map((k) => `"${k}"`).join(', ');
  const photoOptions = list(photos);
  const pairOptions = list(pairs);
  const anyPhoto = list({ ...photos, ...pairs });
  const btn = '[{ name: label, label: Label, widget: string }, { name: href, label: Link, widget: string }]';
  const side = (name: string, label: string) => `
          - name: ${name}
            label: "${label}"
            widget: object
            collapsed: true
            fields:
              - { name: title, label: Heading, widget: string, required: false }
              - { name: photo, label: "Small photo", widget: select, required: false, options: [${anyPhoto}] }
              - { name: text, label: Paragraphs, widget: list, required: false, field: { name: p, label: Paragraph, widget: text } }
              - { name: list, label: "List lines", widget: list, required: false, field: { name: line, label: Line, widget: string } }
              - { name: rows, label: "Label and value rows (fees, hours)", widget: list, required: false, fields: [{ name: label, label: Label, widget: string }, { name: value, label: Value, widget: string }] }
              - { name: note, label: "Small print", widget: text, required: false }
              - { name: link, label: Link, widget: object, required: false, collapsed: true, fields: [{ name: label, label: Label, widget: string, required: false }, { name: href, label: Link, widget: string, required: false }] }`;
  const pageFields = `
      - { name: title, label: "Title (the big heading)", widget: string }
      - { name: metaTitle, label: "Title in search results (optional)", widget: string, required: false }
      - { name: description, label: "Search description (under 160 characters)", widget: text }
      - { name: lang, label: "Language", widget: select, options: [en, es], default: en }
      - { name: crumb, label: "Section link above the title", widget: object, required: false, collapsed: true, fields: [{ name: label, label: Label, widget: string, required: false }, { name: href, label: "Link", widget: string, required: false }] }
      - { name: status, label: "Status tag by the title (for example: Currently unavailable)", widget: string, required: false }
      - { name: lede, label: "Intro sentence", widget: text, required: false }
      - name: pair
        label: "Person and pet photo (splits at the seam)"
        widget: object
        required: false
        collapsed: true
        fields:
          - { name: name, label: Photo, widget: select, required: false, options: [${pairOptions}] }
          - { name: a, label: "Person's name (only if the photo shows them)", widget: string, required: false }
          - { name: b, label: "Pet's name (only if the photo shows them)", widget: string, required: false }
          - { name: role, label: "Person's role", widget: string, required: false }
      - { name: photo, label: "Or one whole photo", widget: select, required: false, options: [${photoOptions}] }
      - { name: photoAlt, label: "Photo description (leave empty to use the standard one)", widget: string, required: false }
      - { name: photoPosition, label: "Photo focus (for example: 50% 30%)", widget: string, required: false }
      - { name: sidePhoto, label: "Photo beside the text on wide screens (pages without a form box)", widget: select, required: false, options: [${anyPhoto}] }
      - name: actions
        label: "Buttons under the intro (one solid at most)"
        widget: list
        required: false
        fields:
          - { name: label, label: Label, widget: string }
          - { name: href, label: Link, widget: string }
          - { name: style, label: Style, widget: select, options: [solid, link], default: link }
      - { name: pets, label: "Show the Shelterluv list of adoptable pets", widget: boolean, default: false, required: false }
      - { name: donateForm, label: "Show the donation form (once it is switched on in Settings)", widget: boolean, default: false, required: false }
      - name: meet
        label: "Two things side by side, joined by the &"
        widget: object
        required: false
        collapsed: true
        fields:
          - { name: place, label: "Where", widget: select, options: [before, after], default: after }${side('a', 'Left side')}${side('b', 'Right side')}
      - name: form
        label: "Form box (a button to a form kept elsewhere)"
        widget: object
        required: false
        collapsed: true
        fields:
          - { name: title, label: Heading, widget: string, required: false }
          - { name: text, label: "One line", widget: string, required: false }
          - { name: label, label: "Button label", widget: string, required: false }
          - { name: href, label: "Form link", widget: string, required: false }
      - { name: videos, label: "YouTube videos", widget: list, required: false, fields: [{ name: id, label: "Video id (the part after v=)", widget: string }, { name: title, label: "Video title", widget: string }] }
      - name: events
        label: "Upcoming events on this page"
        widget: object
        required: false
        collapsed: true
        fields:
          - { name: title, label: Heading, widget: string, required: false }
          - { name: match, label: "Only events whose title contains", widget: string, required: false }
      - { name: relatedTitle, label: "Heading over the related links", widget: string, required: false }
      - name: related
        label: "Related links"
        widget: list
        required: false
        fields:
          - { name: title, label: Title, widget: string }
          - { name: text, label: "One line", widget: string, required: false }
          - { name: href, label: Link, widget: string }
          - { name: tag, label: "Tag (optional)", widget: string, required: false }
      - { name: newsletter, label: "Show the newsletter sign-up", widget: boolean, default: false, required: false }
      - { name: noindex, label: "Hide from search engines", widget: boolean, default: false, required: false }
      - { name: body, label: "Page text", widget: markdown }`;
  const pages = (name: string, label: string, folder: string, path: string) => `
  - name: ${name}
    label: "${label}"
    label_singular: "Page"
    folder: ${c}/pages${folder}
    create: true
    extension: md
    format: frontmatter
    slug: "{{slug}}"
    summary: "{{title}} (${path}{{slug}}/)"
    fields:${pageFields}`;
  const yml = `# Generated by src/pages/admin/config.yml.ts. Edit that file, not this output.
backend:
  name: github
  repo: ${repo}
  branch: ${branch}
  base_url: ${base}
  auth_endpoint: api/auth/
publish_mode: editorial_workflow
${process.env.VERCEL ? '' : 'local_backend: true\n'}site_url: ${base}
display_url: ${base}
logo_url: ${base}/icon-512.png
media_folder: ${p}public/media/uploads
public_folder: /media/uploads

collections:
  - name: events
    label: "Events"
    label_singular: "Event"
    folder: ${c}/events
    create: true
    extension: md
    format: frontmatter
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    summary: "{{start}}: {{title}}"
    sortable_fields: [start, title]
    editor: { preview: false }
    fields:
      - { name: title, label: Title, widget: string }
      - { name: start, label: "Starts (the event leaves the site the day after it ends)", widget: datetime, format: "YYYY-MM-DDTHH:mm", date_format: "YYYY-MM-DD", time_format: "HH:mm", picker_utc: false }
      - { name: end, label: "Ends (optional)", widget: datetime, format: "YYYY-MM-DDTHH:mm", date_format: "YYYY-MM-DD", time_format: "HH:mm", picker_utc: false, required: false, default: "" }
      - { name: when, label: "Date in your own words (optional, replaces the date shown)", widget: string, required: false }
      - { name: where, label: Where, widget: string, required: false }
      - { name: summary, label: "One or two sentences", widget: text, required: false }
      - { name: lang, label: Language, widget: select, options: [en, es], default: en }
      - { name: link, label: "Link to a page with more", widget: object, required: false, collapsed: true, fields: [{ name: label, label: Label, widget: string, required: false }, { name: href, label: Link, widget: string, required: false }] }
  - name: posts
    label: "News and stories"
    label_singular: "Post"
    folder: ${c}/posts
    create: true
    extension: md
    format: frontmatter
    slug: "{{slug}}"
    summary: "{{date}}: {{title}}"
    sortable_fields: [date, title]
    fields:
      - { name: title, label: Title, widget: string }
      - { name: description, label: "Search description", widget: text }
      - { name: date, label: Date, widget: datetime, format: "YYYY-MM-DD", date_format: "YYYY-MM-DD", time_format: false, picker_utc: false }
      - { name: author, label: Author, widget: string, required: false }
      - { name: category, label: Category, widget: string, default: Blog }
      - { name: videos, label: "YouTube videos", widget: list, required: false, fields: [{ name: id, label: "Video id (the part after v=)", widget: string }, { name: title, label: "Video title", widget: string }] }
      - { name: body, label: Text, widget: markdown }${pages('pages', 'Pages', '', '/')}${pages('pages_programs', 'Pages: Get help', '/programs', '/programs/')}${pages('pages_rehome', 'Pages: Rehoming', '/rehome', '/rehome/')}${pages('pages_resources', 'Pages: Resources', '/resources', '/resources/')}${pages('pages_support', 'Pages: Ways to give', '/support', '/support/')}${pages('pages_about', 'Pages: About', '/about', '/about/')}
  - name: settings
    label: "Home, team, menus, and contact"
    editor: { preview: false }
    files:
      - name: home
        label: "Home page"
        file: ${c}/settings/home.json
        fields:
          - name: hero
            label: "Top of the page"
            widget: object
            fields:
              - { name: titleStart, label: "Headline, first part", widget: string }
              - { name: titleJoin, label: "Joining word (set in italics)", widget: string }
              - { name: titleEnd, label: "Headline, last part", widget: string }
              - { name: sub, label: "Line under the headline", widget: text }
              - { name: button, label: Button, widget: object, fields: ${btn} }
              - { name: links, label: "Links beside the button", widget: list, fields: ${btn} }
          - name: help
            label: "Get help"
            widget: object
            fields:
              - { name: line1, label: "Big line, first half", widget: string }
              - { name: line2, label: "Big line, second half", widget: string }
              - { name: intro, label: Intro, widget: text }
              - { name: programs, label: "Programs on the leash", widget: list, fields: [{ name: title, label: Title, widget: string }, { name: text, label: "One line", widget: string }, { name: href, label: Link, widget: string }] }
              - { name: button, label: Button, widget: object, fields: ${btn} }
              - { name: links, label: "Links beside the button", widget: list, fields: ${btn} }
          - name: adopt
            label: Adopt
            widget: object
            fields:
              - { name: title, label: Heading, widget: string }
              - { name: text, label: Text, widget: text }
              - { name: button, label: Button, widget: object, fields: ${btn} }
              - { name: tail, label: "Happy tail", widget: text }
              - { name: tailLink, label: "Happy tail link", widget: object, fields: ${btn} }
          - name: volunteer
            label: Volunteer
            widget: object
            fields:
              - { name: title, label: Heading, widget: string }
              - { name: text, label: Text, widget: text }
              - { name: button, label: Button, widget: object, fields: ${btn} }
              - { name: notes, label: "Notes", widget: list, fields: [{ name: title, label: Title, widget: string }, { name: text, label: "One line", widget: string }, { name: href, label: Link, widget: string }] }
          - name: team
            label: "Team roll"
            widget: object
            fields:
              - { name: title, label: Heading, widget: string }
              - { name: roll, label: "People (their ids from the Staff list)", widget: list, field: { name: id, label: "Staff id", widget: string } }
              - { name: button, label: Button, widget: object, fields: ${btn} }
          - name: give
            label: Give
            widget: object
            fields:
              - { name: titleStart, label: "Heading, first part", widget: string }
              - { name: titleJoin, label: "Joining word (set in italics)", widget: string }
              - { name: titleEnd, label: "Heading, last part", widget: string }
              - { name: text, label: Text, widget: text }
              - { name: button, label: Button, widget: object, fields: ${btn} }
              - { name: link, label: "Second link", widget: object, fields: ${btn} }
              - { name: note, label: Note, widget: object, fields: [{ name: title, label: Title, widget: string }, { name: text, label: "One line", widget: string }, { name: href, label: Link, widget: string }] }
          - name: visit
            label: Visit
            widget: object
            fields:
              - { name: historyTitle, label: "History line (large)", widget: text }
              - { name: historyText, label: "History text", widget: text }
              - { name: historyLink, label: "History link", widget: object, fields: ${btn} }
              - { name: espanol, label: "Words after Sábados en Español", widget: string }
              - { name: button, label: Button, widget: object, fields: ${btn} }
      - name: staff
        label: "Staff"
        file: ${c}/settings/staff.json
        fields:
          - name: people
            label: People
            widget: list
            summary: "{{fields.name}}, {{fields.role}}"
            fields:
              - { name: id, label: "Id (lowercase, with hyphens; never change it once set)", widget: string }
              - { name: name, label: Name, widget: string }
              - { name: pet, label: "Pet in the photo (only if the photo shows them)", widget: string, required: false }
              - { name: role, label: Role, widget: string }
              - { name: bio, label: "Bio paragraphs", widget: list, required: false, field: { name: p, label: Paragraph, widget: text } }
              - { name: photo, label: "Person and pet photo", widget: select, required: false, options: [${pairOptions}] }
      - name: board
        label: "Board of Directors"
        file: ${c}/settings/board.json
        fields:
          - name: people
            label: People
            widget: list
            summary: "{{fields.name}}, {{fields.role}}"
            fields:
              - { name: id, label: "Id (lowercase, with hyphens)", widget: string }
              - { name: name, label: Name, widget: string }
              - { name: role, label: Role, widget: string }
              - { name: bio, label: "Bio paragraphs", widget: list, required: false, field: { name: p, label: Paragraph, widget: text } }
      - name: nav
        label: "Menus"
        file: ${c}/settings/nav.json
        fields:
          - { name: main, label: "Header links", widget: list, fields: ${btn} }
          - { name: donate, label: "Donate button", widget: object, fields: ${btn} }
          - name: menu
            label: "Menu groups"
            widget: list
            fields:
              - { name: title, label: Title, widget: string }
              - { name: links, label: Links, widget: list, fields: ${btn} }
      - name: site
        label: "Contact, hours, and links"
        file: ${c}/settings/site.json
        fields:
          - { name: name, label: Name, widget: string }
          - { name: short, label: "Short name", widget: string }
          - { name: legalName, label: "Legal name", widget: string }
          - { name: mission, label: Mission, widget: text }
          - { name: vision, label: Vision, widget: text }
          - { name: what, label: "What Roice-Hurst is, in one line", widget: text }
          - { name: foundingYear, label: Founded, widget: string }
          - { name: phone, label: "Phone, as shown", widget: string }
          - { name: tel, label: "Phone for tap-to-call (+1 and digits)", widget: string }
          - { name: email, label: Email, widget: string }
          - { name: fosterEmail, label: "Foster email", widget: string }
          - { name: street, label: Street, widget: string }
          - { name: city, label: City, widget: string }
          - { name: region, label: State, widget: string }
          - { name: zip, label: ZIP, widget: string }
          - { name: mailing, label: "Mailing address", widget: string }
          - { name: admin, label: "Admin offices", widget: string }
          - { name: hoursLine, label: "Open hours, in words", widget: string }
          - { name: closedLine, label: "Closed days, in words", widget: string }
          - name: hours
            label: "Hours (for search engines)"
            widget: list
            fields:
              - { name: days, label: "Days, in words", widget: string }
              - { name: schema, label: Days, widget: select, multiple: true, options: [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday] }
              - { name: opens, label: "Opens (24h, for example 12:00)", widget: string }
              - { name: closes, label: "Closes (24h, for example 16:00)", widget: string }
          - { name: map, label: "Directions link", widget: string }
          - name: social
            label: "Social links"
            widget: object
            fields:
              - { name: Facebook, label: Facebook, widget: string }
              - { name: Instagram, label: Instagram, widget: string }
              - { name: TikTok, label: TikTok, widget: string }
              - { name: YouTube, label: YouTube, widget: string }
          - { name: embedDonateForm, label: "Show the Neon donation form inside the Donate page (works only on rhhumanesociety.org)", widget: boolean, default: false }
          - name: links
            label: "Outside services"
            widget: object
            fields:
              - { name: shelterluv, label: "Shelterluv adoptable pets", widget: string }
              - { name: donate, label: "Neon donation form", widget: string }
              - { name: donorLogin, label: "Neon donor login", widget: string }
              - { name: appeal, label: "Neon appeal form", widget: string }
              - { name: directMail, label: "Neon direct mail form", widget: string }
              - { name: jakesFund, label: "Colorado Gives (Jake's Fund)", widget: string }
              - { name: volunteerApply, label: "Volunteer application", widget: string }
              - { name: volunteerGroup, label: "Volunteer group inquiry", widget: string }
              - { name: volunteerPortal, label: "Volunteer portal", widget: string }
              - { name: fosterApply, label: "Foster application", widget: string }
              - { name: fosterPortal, label: "Foster portal", widget: string }
              - { name: fosterHandbook, label: "Foster handbook", widget: string }
              - { name: fosterChecklist, label: "Foster home checklist", widget: string }
              - { name: clinic, label: "Vaccine clinic booking", widget: string }
              - { name: amazon, label: "Amazon wish list", widget: string }
              - { name: chewy, label: "Chewy wish list", widget: string }
              - { name: newsletter, label: "Mailchimp sign-up address", widget: string }
              - { name: oldSite, label: "Old website address", widget: string }
`;
  return new Response(yml, { headers: { 'content-type': 'text/yaml; charset=utf-8' } });
};
