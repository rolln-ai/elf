# Editing the WeeCycle website

A short guide for WeeCycle staff. You don't need to know any code.

## Sign in

1. Go to `https://weecycle.org/admin/`. Until cutover, there is no working address for this yet (see below).
2. Click "Login with GitHub" and sign in with your own GitHub account.
3. If it says you don't have access, ask whoever manages WeeCycle's GitHub organization to add your account to the website repository with write access.

Sign-in is switched off on the preview at elf-weecycle.vercel.app. It starts working once WeeCycle sets up its GitHub sign-in ([cutover-runbook.md](cutover-runbook.md), step 8).

## What you can change

| In the CMS | What it changes |
| --- | --- |
| Site settings → Holiday / seasonal campaign | The teal campaign band on the home page, and which form Donate Today uses. Turn the first switch off after the campaign ends. |
| Site settings → Impact numbers | The numbers on the home page and the year-by-year bars on About Us, plus the annual report links |
| Site settings → Gear donations | Collection hours, Saturday dates, closures, accepted and not-accepted items, drop-off locations |
| Site settings → Get Help page and FAQ | The Get Help intro, "What you need to know" and the FAQ |
| Site settings → Our Village | Monthly giving amounts and text |
| Site settings → Team and board | Staff and board lists |
| Site settings → Contact details and links | Address, phone, email, donation form links, volunteer, gear drive, Amazon, Shop and Partner login links, social links |
| Distribution events | One entry per Mobile Baby Essentials distribution |
| Partner organizations | The partner directory and the partner list on the home page |
| Stories and quotes | Quotes from families and volunteers. "Feature on the home page" picks the home page story. |

## Publish a change

1. Make your edit and click **Save**. That saves a draft. Nothing on the live site changes yet.
2. Open the **Workflow** tab. Move the draft to **Ready**, then click **Publish**.
3. The site rebuilds in about a minute. Reload the page to see it.

If something is wrong with an edit, the site refuses to publish it and keeps the last good version live. That covers a missing required field, text where a number should be, or a link that doesn't start with `https://`. Fix the field and publish again.

## Weekly and seasonal jobs

- **Distributions.** Add each new event at least a day ahead. Old events hide themselves after they end. To cancel one, open it and switch on "Canceled". It stays listed with a "Canceled" label.
- **Saturday gear collection.** Update the dates in Gear donations.
- **Campaigns.** Update or turn off the campaign band when the season changes. While it is on, the main Donate buttons use the campaign's form. When it is off, they go back to the general form, `secure.qgiv.com/for/weecycle/`.
- **Once a year.** Add the new year's impact numbers and annual report, and review the partner list.

## Photos

- Upload the largest original photo you have. The site resizes it.
- Staff photos are square JPGs named after the person, for example `morgan-seibel.jpg`. Put that name, without `.jpg`, in the staff entry's photo field.

## Things the CMS doesn't change

- **The forms.** These are the contact form, donation receipt, car seat form, EZ tax credit form and newsletter sign-up. Their questions match the old WordPress and Bloomerang forms and are set in the site's code (`src/lib/forms.ts`). Submissions arrive by email at `info@weecycle.org`. To change a question, ask whoever maintains the code.
- **Page wording outside the settings above,** such as the About Us history or the Donate page text. That is in the page files. Ask whoever maintains the code, or edit the file on GitHub.
- **Redirects from old weecycle.org addresses.** They are in `docs/url-map.csv` (HANDOFF.md, "Old URLs and redirects").
