// How each migrated LYG page opens. Inner pages open in different ways on purpose:
//   photo: a color field with the title beside one of LYG's photos (faces kept clear)
//   tag:   the title on a "HELLO, we are" name tag (programs and crews)
//   poster: a full-width color poster with the title only (events and info pages)
//   plain: a quiet ruled opening for long text (stories, policies)
// `h1` is a short display title when LYG's own page title is long or unclear.
export type Aside = { title: string; text?: string; links: { label: string; href: string; primary?: boolean }[] };
export type PageConf = {
  head?: 'photo' | 'tag' | 'poster' | 'plain';
  h1?: string; kicker?: string; lede?: string; color?: string; photo?: string; pos?: string; alt?: string; caption?: string;
  section?: string; aside?: Aside[]; next?: string[]; mark?: string;
};

const vol: Aside = { title: 'Volunteer', text: 'Sign up through LYG\'s volunteer page. Questions go to office@lovelandyouthgardeners.org.', links: [
  { label: 'Youth program sign-up', href: 'https://bttr.im/0skou', primary: true },
  { label: 'General sign-up', href: 'https://bttr.im/qm486' },
] };
const give: Aside = { title: 'Give', links: [
  { label: 'Give on Colorado Gives', href: 'https://www.coloradogives.org/donate/lovelandyouthgardeners', primary: true },
  { label: 'Give with PayPal', href: 'https://www.paypal.com/ncp/payment/JVNBX6QZU7E92' },
  { label: 'Round up with RoundUp', href: 'https://www.roundup.org/nonprofits/loveland-youth-gardeners-co-loveland-g30m7g6' },
] };
const visit: Aside = { title: 'Visit the farm', text: 'LYG Good Enough Farm, 2500 East 1st Street, Loveland. Park at the Boys & Girls Club and walk south.', links: [
  { label: 'Get directions', href: 'https://www.google.com/maps/dir/?api=1&destination=2500+East+1st+Street+Loveland+CO+80537', primary: true },
  { label: 'Plan your visit', href: '/plan-your-visit' },
] };
const ask = (who: string, email: string): Aside => ({ title: 'Questions?', text: `Email ${who}.`, links: [{ label: email, href: `mailto:${email}` }] });

export const pageConf: Record<string, PageConf> = {
  'programs-1': { head: 'photo', h1: 'Programs', kicker: 'Programs', lede: 'For over 30 years, LYG programs have used therapeutic horticulture to build life skills, time in nature, teamwork, and giving back.', color: 'var(--tee)', photo: '20220810-105356-1669231896.jpg', pos: '50% 40%', alt: 'The LYG crew in teal shirts holding flowers under the shade sails.', next: ['/lead', '/green-adventures', '/repair-to-grow', '/cultivating-community'] },
  'lead': { head: 'tag', h1: 'L.E.A.D.', kicker: 'Teens 14 to 21, summer', lede: 'Leadership Exploration And Development: LYG\'s vocational therapeutic horticulture program for teens.', color: 'var(--tee)', photo: '2023-11-30-14-56-32-1701381406.jpg', pos: '50% 30%', alt: 'A young man in a yellow tee holding a bouquet of sunflowers and amaranth.', aside: [{ title: 'Register', text: 'Registration opens March 30, each year. L.E.A.D. 2027 runs June 1 to September 25.', links: [
    { label: 'New student registration', href: 'https://forms.gle/aZiQFYVotHMhXXAR8', primary: true },
    { label: 'Returning student registration', href: 'https://forms.gle/pmVYgHtPWeCc4eZB6' },
    { label: 'Pay the registration fee', href: 'https://www.lovelandyouthgardeners.org/product/l-e-a-d-registration-cost/28' },
  ] }, ask('the Farm Programs Manager', 'fpm@lovelandyouthgardeners.org')], next: ['/the-farm-garden', '/csa-shares', '/deanna-dow'] },
  'lead-handbook': { head: 'plain', h1: 'L.E.A.D. handbook', kicker: 'L.E.A.D.', next: ['/lead'] },
  'green-adventures': { head: 'tag', h1: 'Green Adventures', kicker: 'Kids up to 12', lede: 'Programs for younger gardeners that get kids outside, moving, and connected to nature.', color: 'var(--sprout)', photo: '2025-02-05-15-12-23-1738793555.jpg', pos: '50% 30%', alt: 'A boy in a tie-dye shirt smiling and holding a paper craft.', next: ['/day-camps', '/my-little-and-me', '/community-programs'] },
  'day-camps': { head: 'photo', h1: 'Day Camps', kicker: 'Green Adventures, ages 6 to 10', lede: 'Half-day camps at the farm: scavenger hunts, nature art, STEAM projects, and play in the dirt.', color: 'var(--sprout)', photo: '2023-05-03-22-26-31-1683174401.jpg', pos: '50% 50%', alt: 'Six kids with their arms up in a green field at the farm.', aside: [{ title: 'Sign up', text: 'Registration for 2027 starts Jan 1. Scholarships are available.', links: [
    { label: 'Registration form', href: 'https://docs.google.com/forms/d/e/1FAIpQLSftucyHTcBwHoBj5vcXBGT80Kesuc9OaA0ZT0gzkoxAVowWyw/viewform', primary: true },
    { label: 'Scholarship application', href: 'https://docs.google.com/forms/d/e/1FAIpQLSemtXk5Tb2EICUJgJVBF5UNHbHBDbRoXb2YsEc6IiK0-OzBdw/viewform' },
    { label: 'Pay for day camps', href: 'https://www.lovelandyouthgardeners.org/product/green-adventures-day-camps/31' },
  ] }, ask('the office', 'office@lovelandyouthgardeners.org')], next: ['/my-little-and-me', '/green-adventures'] },
  'my-little-and-me': { head: 'photo', h1: 'My Little & Me', kicker: 'Green Adventures, ages 3 to 5', lede: 'A nature-focused learning and social group for little ones and their grown-ups.', color: 'var(--sprout)', photo: '2025-02-05-14-55-59-1738792590.jpg', pos: '50% 35%', alt: 'A young child holding flowers at the farm.', aside: [{ title: 'Sign up', text: 'Registration for 2027 starts Jan 1.', links: [
    { label: 'Registration form', href: 'https://docs.google.com/forms/d/e/1FAIpQLSc-b6TQ48GFExpw0yJBu6DYjNEo74Bof3uPaAgR4lxNqmW72A/viewform', primary: true },
    { label: 'Pay for My Little & Me', href: 'https://www.lovelandyouthgardeners.org/product/green-adventures-my-little-me/32' },
  ] }, ask('the office', 'office@lovelandyouthgardeners.org')], next: ['/day-camps', '/green-adventures'] },
  'repair-to-grow': { head: 'tag', h1: 'Repair to Grow', kicker: 'Partner programs, Larimer County', lede: 'Horticultural therapy programs made for the youth each partner agency serves.', color: 'var(--carrot)', photo: '2025-04-09-10-45-24-1744217169.jpg', pos: '50% 50%', alt: 'A group in the hoop house with seed trays.', next: ['/repair-to-grow-programs', '/boys-diversion-program', '/cultivating-community'] },
  'repair-to-grow-programs': { head: 'photo', h1: 'Repair to Grow programs', kicker: 'Repair to Grow', color: 'var(--carrot)', photo: 'cc-1-1683175045.jpg', pos: '50% 40%', alt: 'Students and LYG staff working with plants at a table.', aside: [ask('the Executive Director, Jeanie Phillips', 'director@lovelandyouthgardeners.org')], next: ['/repair-to-grow', '/boys-diversion-program'] },
  'boys-diversion-program': { head: 'poster', h1: 'Diversion Program', kicker: 'Repair to Grow', color: 'var(--carrot)', aside: [ask('the Executive Director, Jeanie Phillips', 'director@lovelandyouthgardeners.org')], next: ['/repair-to-grow', '/repair-to-grow-programs'] },
  'cultivating-community': { head: 'photo', h1: 'Cultivating Community', kicker: 'Programs on the road', color: 'var(--peach)', photo: 'rjkids-1645733289.jpg', pos: '50% 40%', alt: 'Young people working in the garden on a service day.', next: ['/community-programs', '/farm-work-days', '/laurens-community-garden'] },
  'community-programs': { head: 'poster', h1: 'Service days, tours, and trips', kicker: 'Community programs', color: 'var(--peach)', aside: [{ title: 'Book a visit', text: 'Email Jeanie with "Field Trips" in the subject line, with your dates, topics, group size, and ages.', links: [{ label: 'director@lovelandyouthgardeners.org', href: 'mailto:director@lovelandyouthgardeners.org?subject=Field%20Trips', primary: true }] }, ask('the Farm Programs Manager about service days', 'fpm@lovelandyouthgardeners.org')], next: ['/buy-lyg-produce', '/cultivating-community'] },
  'internship': { head: 'plain', h1: 'Work study and internships', kicker: 'Programs', next: ['/employment-opportunities', '/volunteer-opportunities'] },

  'the-farm': { head: 'photo', h1: 'Good Enough Farm', kicker: 'The farm', lede: 'A 0.6 acre, wheelchair accessible teaching farm on an old BMX track, built bit by bit since 2021.', color: 'var(--carrot)', photo: '2023-05-08-11-06-52-1683565627.jpg', pos: '50% 40%', alt: 'Raised beds and trellises at Good Enough Farm.', aside: [visit], next: ['/the-farm-garden', '/plan-your-visit', '/buy-lyg-produce'] },
  'the-farm-garden': { head: 'poster', h1: 'Around the farm', kicker: 'The farm', lede: 'Program beds, gardens, the chickens, the bees, and the compost: a walk around Good Enough Farm.', color: 'var(--sprout)', aside: [visit], next: ['/the-farm', '/plan-your-visit'] },
  'plan-your-visit': { head: 'photo', h1: 'Plan your visit', kicker: 'The farm', lede: 'Good Enough Farm is at 2500 East 1st Street in Loveland. Park at the Boys & Girls Club and walk south to the farm.', color: 'var(--tee)', photo: '20230818-102936-1692560148.jpg', pos: '50% 60%', alt: 'The education circle under the red shade sails.', aside: [visit, { title: 'Drive-up and ADA access', text: 'Most guests walk across the field from parking. For deliveries or ADA access, contact LYG ahead of time.', links: [{ label: 'Email the office', href: 'mailto:director@lovelandyouthgardeners.org' }] }], next: ['/the-farm', '/events', '/community-programs'] },
  'laurens-community-garden': { head: 'photo', h1: 'Lauren\'s Community Garden', kicker: 'The farm', color: 'var(--sprout)', photo: 'img-20230130-103321-1675100638.jpg', pos: '50% 40%', alt: 'A group holding the Lauren\'s Community Garden banner at the farm.', next: ['/the-farm', '/cultivating-community'] },

  'buy-lyg-produce': { head: 'photo', h1: 'Farm stand', kicker: 'Buy LYG produce', lede: 'Honey, eggs, vegetables, fruit, herbs, and fresh cut flowers, grown by LYG\'s youth.', color: 'var(--cone)', photo: '2023-05-08-11-53-54-1683568455.jpg', pos: '50% 35%', alt: 'The youth crew in teal LYG shirts at the pink farm stand booth.', aside: [{ title: 'Market days', text: 'Tuesdays, 9 AM to 1 PM (or until the produce runs out), in the JAX parking lot, 2665 W Eisenhower Blvd, Loveland. The 2026 market ran June 2 to August 11.', links: [{ label: 'Email about produce', href: 'mailto:fpm@lovelandyouthgardeners.org', primary: true }] }], next: ['/csa-shares', '/s/shop', '/the-farm'] },
  'csa-shares': { head: 'tag', h1: 'CSA Farm Share', kicker: 'Farm stand', lede: 'Buy a share of the youth-led farm\'s harvest in advance.', color: 'var(--cone)', photo: '2023-05-03-22-51-40-1683175913.jpg', pos: '50% 50%', alt: 'A bunch of rainbow carrots.', aside: [{ title: 'Be first to hear', text: 'Details on cost and season length are still being set. Join the newsletter to hear first.', links: [{ label: 'Join the newsletter', href: 'https://lp.constantcontactpages.com/su/9QuSsSw', primary: true }] }], next: ['/buy-lyg-produce', '/lead'] },

  'events': { head: 'poster', h1: 'Events', kicker: 'On the calendar', lede: 'Events and schedules can change. Please check the details the day before you come.', color: 'var(--cone)', next: ['/events-calendar', '/garden-and-art-tour', '/harvest-fall-fest', '/farm-work-days'] },
  'events-calendar': { head: 'poster', h1: 'Calendar', kicker: 'Events', color: 'var(--cone)', aside: [ask('the office', 'office@lovelandyouthgardeners.org')], next: ['/events'] },
  'garden-and-art-tour': { head: 'photo', h1: 'Garden Tour & Art Show', kicker: 'Events, June 2027', color: 'var(--sprout)', photo: 'loveland-youth-gardeners-garden-tour-and-art-show-1777127595.jpg', pos: '50% 30%', alt: 'LYG\'s 2026 Garden Tour and Art Show poster: an illustrated cherub among flowers on green.', next: ['/events', '/sponsorship-opportunities'] },
  'harvest-fall-fest': { head: 'photo', h1: 'Fall Harvest Festival', kicker: 'Events', color: 'var(--carrot)', photo: 'lyg-photo-2-1701282795.jpg', pos: '50% 50%', alt: 'Pumpkins and squash from the harvest.', next: ['/events'] },
  'farm-work-days': { head: 'photo', h1: 'Community Farm Work Days', kicker: 'Events', lede: 'Special projects and farm maintenance, for individuals and groups of all ages.', color: 'var(--tee)', photo: '2026-06-03-13-51-14-1780516283.jpg', pos: '50% 40%', alt: 'A volunteer planting at a farm work day.', aside: [{ title: 'Sign up', links: [{ label: 'Farm Work Day sign-up', href: 'https://docs.google.com/forms/d/e/1FAIpQLSdJ7AsMDLdNxGidMNtdOSP8G4qDwlYbwujET3fnF-4ixB_ehg/viewform', primary: true }] }, ask('the office', 'office@lovelandyouthgardeners.org')], next: ['/volunteer-opportunities', '/events'] },

  'get-involved': { head: 'photo', h1: 'Get involved', kicker: 'Get involved', lede: 'Give your time, your garden produce, or a gift. LYG would love to talk with you.', color: 'var(--tee)', photo: '20220811-102700-1675876655.jpg', pos: '50% 35%', alt: 'Two smiling volunteers in green LYG shirts.', aside: [vol, give], next: ['/volunteer-opportunities', '/donate', '/sponsorship-opportunities', '/wish-list'] },
  'volunteer-opportunities': { head: 'tag', h1: 'Volunteer', kicker: 'Get involved', lede: 'Mentor youth, help at the farm, bring a group, or teach a skill.', color: 'var(--tee)', photo: '2025-02-18-09-27-12-1739896043.jpg', pos: '50% 35%', alt: 'A young gardener and a volunteer in a purple VOLUNTEER shirt, smiling at the farm.', aside: [vol], next: ['/volunteer-position-descriptions', '/farm-work-days', '/get-involved'] },
  'volunteer-position-descriptions': { head: 'poster', h1: 'Volunteer roles', kicker: 'Get involved', color: 'var(--tee)', aside: [vol], next: ['/volunteer-opportunities'] },
  'sponsorship-opportunities': { head: 'photo', h1: 'Sponsorships', kicker: 'Get involved', color: 'var(--peach)', photo: 'sponsor-package-cover-1738349126.jpg', pos: '50% 30%', alt: 'Cover of LYG\'s business partnership opportunities packet.', aside: [ask('the Executive Director', 'director@lovelandyouthgardeners.org')], next: ['/get-involved', '/donate'] },
  'wish-list': { head: 'poster', h1: 'Wish list', kicker: 'Get involved', color: 'var(--peach)', aside: [ask('the Executive Director about dropping off items', 'director@lovelandyouthgardeners.org')], next: ['/donate', '/get-involved'] },
  'bloom-boosters': { head: 'photo', h1: 'Bloom Boosters', kicker: 'Monthly giving', lede: 'Monthly donors give LYG steady support all year, so it can plan for the future.', color: 'var(--cone)', photo: 'bloom-boosters-basic-cropped-1707258239.jpg', pos: '50% 50%', alt: 'Bloom Boosters: We grow better when we grow together!', aside: [{ title: 'Give monthly', links: [
    { label: 'Become a Bloom Booster', href: 'https://square.link/u/gIDKL1pi', primary: true },
    { label: 'Monthly gift on Colorado Gives', href: 'https://www.coloradogives.org/organization/lovelandyouthgardeners' },
  ] }], next: ['/donate', '/wish-list'] },
  'employment-opportunities': { head: 'plain', h1: 'Jobs', kicker: 'Get involved', next: ['/internship', '/volunteer-opportunities'] },

  'about-us': { head: 'photo', h1: 'About LYG', kicker: 'About', lede: 'A youth-led farm in Loveland since the first seeds went in, May 1996.', color: 'var(--tee)', photo: '2022-01-28-20-29-04-1643426955.jpg', pos: '50% 30%', alt: 'A big group of teens holding up flowers at the garden.', next: ['/history', '/our-team', '/impact-report', '/participant-testimonies'] },
  'mission': { head: 'poster', h1: 'Mission and vision', kicker: 'About', color: 'var(--tee)', next: ['/history', '/about-us'] },
  'history': { head: 'photo', h1: 'Our roots', kicker: 'About, since 1996', color: 'var(--peach)', photo: '2023-02-08-09-12-33-1675872763.jpg', pos: '50% 30%', alt: 'A young man in a vest holding a harvest in a row of crops.', next: ['/about-us', '/joanna-rago-innovation-award', '/s/stories'] },
  'our-team': { head: 'poster', h1: 'Our team', kicker: 'About', color: 'var(--peach)', next: ['/contact-us', '/about-us'] },
  'impact-report': { head: 'poster', h1: '2025 impact report', kicker: 'About', color: 'var(--tee)', next: ['/previous-impact-report', '/about-us'] },
  'previous-impact-report': { head: 'poster', h1: '2022 impact report', kicker: 'About', color: 'var(--peach)', next: ['/impact-report'] },
  'participant-testimonies': { head: 'poster', h1: 'In their words', kicker: 'Participant testimonials', lede: 'Youth, families, volunteers, donors, and partners on what happens at LYG.', color: 'var(--tee)', next: ['/about-us', '/lead'] },
  'joanna-rago-innovation-award': { head: 'poster', h1: 'Joanna Rago Innovation Award', kicker: 'About', color: 'var(--sprout)', next: ['/history', '/deanna-dow'] },
  'deanna-dow': { head: 'poster', h1: 'Deanna Dow Spirit of Service Award', kicker: 'About', color: 'var(--sprout)', next: ['/lead', '/s/stories/saying-goodbye'] },
  'faqs': { head: 'plain', h1: 'FAQs', kicker: 'About', next: ['/contact-us'] },
};

export const storyConf: PageConf = { head: 'plain', kicker: 'News from the garden', next: ['/s/stories'] };
