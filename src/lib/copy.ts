// Hub copy that appears on the page and in structured data. Keep the two in
// sync by editing only here. Facts come from BUILD_STANDARD.md and
// token-tracking.md in this repo.

export const steps = [
  {
    title: 'Start from their own words',
    body: 'Each rebuild reuses the nonprofit’s own content, photos, logo, and stories. Nothing gets invented; the work is in rearranging, tightening, and designing around what they already published.',
  },
  {
    title: 'Build it from scratch',
    body: 'Each organization gets its own stack, brand, illustration, and motion, built in a dedicated thread. It has to be fast, accessible, and clear on mobile, with obvious ways to get help, give, or volunteer.',
  },
  {
    title: 'Red-team it twice',
    body: 'Before anything ships, a separate design review and a separate security review go over the preview. High-severity findings get fixed, and both reviews are published in the repo.',
  },
  {
    title: 'Hand over the whole thing',
    body: 'A public repo with a handoff guide, an open-source CMS with no paid lock-in, and a demo marked noindex so it never competes with the nonprofit’s own site in search.',
  },
];

export const faq = [
  {
    q: 'What is Elf Days?',
    a: 'Elf Days is a December project from rolln: every day of the month, one Colorado Front Range nonprofit (Fort Collins and Boulder down through Denver to Colorado Springs and Pueblo) gets a custom website rebuilt from scratch, as a gift. Each rebuild is a complete project the organization can take over, with its code, reviews, and handoff guide in a public repository.',
  },
  {
    q: 'Why are the demo sites hidden from search engines?',
    a: 'Every demo carries a noindex, nofollow robots tag and a matching X-Robots-Tag header, so it never takes search traffic from the nonprofit’s real site. If an organization adopts its rebuild on its own domain, the handoff guide explains how to remove those tags.',
  },
  {
    q: 'How are the tokens and dollar amounts counted?',
    a: 'Each build writes a usage.json file that adds up the tokens from every thread that worked on it: art direction, the builder, each design review, the security review, and the hub turns that captured and published that day. It reads the local Claude Code and Codex session logs, and the day page breaks the total down by role and by the model each thread actually ran, as recorded in those logs. The dollar figure prices those tokens at public API list rates for the models used. It is a cost equivalent, not the amount anyone paid.',
  },
  {
    q: 'Can the nonprofit keep and edit its new site?',
    a: 'Yes. Each repository includes HANDOFF.md, which covers running the site, editing content, deploying, owning the CMS and any accounts, and maintaining it. The tools are open source, so nothing requires a paid subscription to keep the site running.',
  },
];

/** Where nonprofits can ask for help with their rebuild. */
export const HELP_EMAIL = 'haydn@rolln.ai';
