# CTA hierarchy

Written Dec 4, 2026 for v4. Haydn's constraint: Elf Day nonprofits usually need several calls to action (get help, give, give monthly, volunteer, donate goods, call), so the site cannot reduce to a single button. The Neon review's complaint was that two equally loud filled buttons appear in both the header and the hero. The answer is a hierarchy: many calls to action, only one of them loud in any one place.

Code: [`src/lib/cta.ts`](../src/lib/cta.ts) (the rules) and [`src/components/CtaGroup.astro`](../src/components/CtaGroup.astro) (the renderer). Both are self-contained, so another Elf Day site can copy them with its own colour tokens.

## Two axes: rank and role

**Rank decides how loud a call to action is.**

| Rank | Style | Limit per group |
| --- | --- | --- |
| 1, primary | Filled button | At most **one** |
| 2, secondary | Outlined button in the role colour | Up to **two** |
| 3, tertiary | Bold, underlined text link, 44px tap height | Any number, listed after the buttons |

**Role decides the colour, so audience paths never look alike.**

| Role | Colour | Used for |
| --- | --- | --- |
| `help` | Navy `#155475` (white text when filled) | Get help, call, directions, Nutrition On Wheels |
| `give` | PCCC aqua, softened to `#4FC9C1` with ink text, edged in deep teal `#177F80` | Give a gift, give monthly, give goods |
| `act` | Ink `#0C3349` | Volunteer, read a story, learn more, contact |

A visitor learns two things once: navy means help and teal means giving; filled means "start here".

## Rules

0. **The audience pair (v7, Haydn).** Since v8 the header and the hero carry the same three calls to action in the same styles: the pair plus Volunteer, outlined in ink as the one secondary. Phones keep the sticky row to the pair; Volunteer is in the hero and the menu.
   **The pair itself:** In the header and the hero only, Get help (filled navy) and Give a gift (filled aqua) are both primary, and they look identical in both places. Their colours tell the two audiences apart, so neither has to recede. `orderCtas()` allows this one pairing and rejects any other group with two filled buttons.

1. **One group per context.** A context is the header, a hero, a section, a card, or the footer. `orderCtas()` throws at build time if a group has more than one primary, more than two secondaries, or more than five items.
2. **Within a group the order is fixed:** primary, then secondary, then tertiary, whatever order the items were written in.
3. **The primary matches the page's job.** The home hero and Get help lead with help. The header, /give/, and the footer lead with giving. Volunteer leads with "Call".
4. **Choosers are the exception.** Where the visitor picks a path (the three doors), every option is secondary in its role colour and the whole card is the link, so no path outranks another.
5. **Two filled buttons may share a screen only in different contexts.** On home, the header's filled button is Give a gift and the hero's is Get help: two places, two jobs, two colours. They are never a filled pair side by side.
6. **The same words everywhere:** "Get help", "Give a gift". Specific actions name what happens: "Call 719-543-7484", "Continue to Colorado Gives".

## Per context on this site

| Context | Primary (filled) | Secondary (outline) | Tertiary (link) |
| --- | --- | --- | --- |
| Header, desktop (1000px+) | Get help (help) and Give a gift (give): the audience pair | Volunteer (act) | Nav: What we do, About, Contact (the Volunteer link becomes the button) |
| Header, phone (sticky row) | the audience pair | | The Menu drawer, which lists Volunteer and does not repeat the pair |
| Home hero (under the lede) | the audience pair | Volunteer (act) | |
| Doors (chooser) | none | Get help, Give a gift, Volunteer | whole card is the link |
| Home video | Give a gift | | About Nutrition On Wheels |
| Give card | Continue to Colorado Gives | Give food or supplies | Volunteer |
| Get help hero | Call 719-543-7484 (help) | Get directions (help) | |
| Hours card | Call 719-543-7484 | Get directions | |
| Give goods hero | Call 719-543-7484 (act) | Give a gift instead (give) | Get directions |
| Volunteer | Call 719-543-7484 (act) | Email us | |
| About hero | Give a gift | Get help | Stories from 2018 and 2019 |
| Story pages | Give a gift | All stories | |
| Footer | Give a gift | Get help | Footer link lists |

## How it scales from two to five

- **Two:** a primary plus one secondary, for example Get help with Give a gift.
- **Three:** add a tertiary link, for example "Call 719-543-7484" under the hero buttons.
- **Four or five:** a primary, two secondaries, and the rest as links. For example: Give monthly (primary, give), Give once (secondary, give), Give goods (secondary, give), Volunteer (link), Call (link).
- **More than five:** split them into two contexts, such as a section and a chooser, or move the extras to the footer. The build fails rather than shipping a sixth button.

## Using it

```astro
---
import CtaGroup from '../components/CtaGroup.astro';
---
<CtaGroup context="home hero" items={[
  { label: 'Get help', href: '/get-help/', role: 'help', rank: 1, size: 'lg' },
  { label: 'Give a gift', href: '/give/', role: 'give', rank: 2, size: 'lg' },
  { label: 'Call 719-543-7484', href: 'tel:+17195437484', role: 'help', rank: 3 },
]} />
```

Classes, for places that need a single button (cards, the header): `ctaClass({ role, rank, size })` returns `btn btn--give` (primary), `btn btn--help btn--outline` (secondary) or `cta-link cta-link--act` (tertiary).

## Adopting it on another Elf Day site

Copy the two files and map the roles to that site's tokens: `help`, `give`, and `act` each need a fill colour, an outline colour, and a text colour that pass AA on the site's grounds. Keep the rules as they are. This pass changes no other Elf Day site.
