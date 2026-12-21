# Copy changes

Every place this site's words differ from thematthewshouse.org (the crawl in
`docs/crawl/`), other than cuts. `scripts/check-words.mjs` holds each page to
the crawl, so anything not listed here or in `docs/words-ok.txt` stops the
build.

## Dashes replaced

The project writes no em dashes and no spaced en dashes, and a hyphen is never
a dash. The Matthews House's own em dashes stay where they wrote them, and
each sentence is listed in `docs/copy-check-ok.txt`. Spaced en dashes became
other punctuation:

| Page | Old site | This site |
| --- | --- | --- |
| /2024-gary-darling-grant-award-matthews-house/ | A SPECIAL REPOST FROM LARIMER COUNTY BEHAVIORAL HEALTH – The Board of… | A special repost from Larimer County Behavioral Health: (its own line, in sentence case) The Board of… |
| /aging-out/ | the real world– from job readiness | the real world: from job readiness |
| /building-community/ | people can send friends – it’s just | people can send friends; it’s just |
| /generational-poverty-education/ | before taxes– it does not | before taxes; it does not |
| /host-homes/ | ages 18 – 21 | ages 18 to 21 |
| /instituto-nacional-para-la-educacion-de-los-adultos/ | new job opportunities – so many doors | new job opportunities; so many doors |
| /instituto-nacional-para-la-educacion-de-los-adultos/ | and communities – which means | and communities, which means |
| /meet-our-executive-program-director/ | 7 employees – I now supervise | 7 employees; I now supervise |
| /tackling-youth-homelessness/ | a great place to live – so it is | a great place to live, so it is |
| /english-as-a-second-language/ | – Jenny Stetson Strange, of a current student | a block quote, with "Jenny Stetson Strange, of a current student" as its last line |
| /guys-girls-groups/ | ” – Shawn Keefer, EE Director | a block quote, with "Shawn Keefer, EE Director" as its last line |
| /more-than-just-homework-help/ | ” – Homework Helpers Volunteer | a block quote, with "Homework Helpers Volunteer" as its last line |
| /shelter/ | you’re not defined by your circumstances – you’re a person | you’re not defined by your circumstances; you’re a person |
| /shelter/ | Health Services – Physical and Mental | Health Services: Physical and Mental |
| /shelter/ | to reach their goals – whether it’s | to reach their goals, whether it’s |
| /parent-caregiver-programs/ | Genesis Project Café – English (and the other sessions) | Genesis Project Café, English |
| /parent-caregiver-programs/ | 9–10:30 a.m. | 9 to 10:30 a.m. |
| /contact/ | Monday – Friday \| 9 am – 5 pm (and each place's hours) | Monday to Friday \| 9 am to 5 pm |
| /contact/ | Community Life Center - Genesis Project, Community Life Center - First Presbyterian | Community Life Center, Genesis Project; Community Life Center, First Presbyterian |
| /business-membership/ | Nicole Armstrong — Executive Director (after the quote) | Nicole Armstrong, Executive Director |
| /annual-report-2025/ | partner names written "X- Y" (Bad Daddy’s- Johnstown, Larimer County- PSSF, and the like) | X, Y (Bad Daddy’s, Johnstown; Larimer County, PSSF); each is in docs/words-ok.txt |
| /events/ | Parent Café – Spanish, Parent Café – Genesis Project | Parent Café: Spanish, Parent Café: Genesis Project |
| Home page title | The Matthews House - Youth & Family Support in NoCo | Youth & Family Support in NoCo \| The Matthews House |

/from-day-one/ keeps its "It boiled down to – I don’t think" as written: the
build task keeps that post whole.

## Capitals set in sentence case

| Page | Old site | This site |
| --- | --- | --- |
| /collaborative-community/ | LEARN, ADAPT, AND OVERCOME | Learn, adapt, and overcome |
| /collaborative-community/ | BREAKING BARRIERS | Breaking barriers |
| /collaborative-community/ | A COLLABORATIVE COMMUNITY | A collaborative community |
| /summer-zone/ | SUMMER WHAT… | Summer what… |
| /summer-zone/ | GAMES, GROWING, AND MORE | Games, growing, and more |
| /summer-zone/ | QUESTIONS? | Questions? |
| /2024-gary-darling-grant-award-matthews-house/ | A SPECIAL REPOST FROM LARIMER COUNTY BEHAVIORAL HEALTH | A special repost from Larimer County Behavioral Health |
| /end-of-the-year-2026/ | THE NEXT STOP (the kicker) | The Next Stop |

## Formatting only (same words)

- Lines the old posts set as plain paragraphs but used as subheads are now
  headings: /nutrien-5-year-partnership/ ("A Shared Commitment to Community
  Well-being", "Expanding Reach with Northern Colorado Regional Youth
  Shelter", "Nutrien: Kitchen Sponsor for Youth Shelter and Fort Collins
  Drop-In Center") and /tis-the-season/ ("Spreading Joy", "Grateful +
  Thankful").
- /the-story-behind-our-logo/: the five "-Trees teach us…" lines are a list.
- /you-are-the-fuel/: the giving and volunteering options are lists.
- /english-as-a-second-language/: "according to Jenny," and the quote after it
  are one paragraph, as one sentence.
- /celebrating-generosity-noco-unify/: the heading that was only the address
  https://nocounify.org/ is a link to it.
- /wild-west-relay-2025-fundraiser/: "👉 Click here to donate now" is a link to
  Donate, without the pointing hand.

## Cuts worth knowing about

- /experiential-education-expansion/: the sentence asking people to contact
  "our EE Coordinator, Andy Whilden, at andy@thematthewhouse.org" is cut. The
  address is misspelled (thematthewhouse.org, without the s), so the link
  would go to someone else's domain. HANDOFF.md lists it as a suggested edit.
- /you-are-the-fuel/: "Planned Giving: for more info about Planned Giving, see
  the graphic below" is cut: the graphic is a picture of text and isn't here.
- /nutrien-5-year-partnership/: the press release's dateline ("Fort Collins,
  CO – 2/14/24") and a "___" rule are cut.
- Empty headings and a stray "**" in old posts are cut.
- /about-us/: the opening paragraph about the caregiving programs is cut; the
  heading is followed by the founder story, then the team.
- /our-work/: the national statistics and the undated impact numbers are cut:
  the build task allows counts only from the 2025 annual report.
- /ways-to-give/: the Giving Guide (a Google Drive file) and the giving
  selector are cut; Donate goes to Qgiv.
- /business-membership/: the logo grid of members by tier is cut; the members
  are listed by name from the 2025 annual report.
- /end-of-the-year-2026/: the weekly stories, the flipbook, and "READ THE
  STORIES" are cut (they lived in embeds and a flipbook host); the Dec 1 stop
  is cut to "Encourage others to give to our campaign." (the "by sharing:"
  list pointed at social posts); the tax paragraph is replaced by the build
  task's "may qualify" sentence, linking /child-care-contribution-tax-credit/.
- /shelter/: the drop-in hours are cut here; hours appear only on /contact/,
  as the build task asks.
- /contact/: the contact form is a link to the live form on thematthewshouse.org
  ("Message or Question"); its field labels are not copied.
- /program-referral/: the referral form is a link to the live form ("Refer or
  Sign Up"); the page's own intro was not in the crawl (the form is an embed),
  so it opens with the home page's line about the programs.
