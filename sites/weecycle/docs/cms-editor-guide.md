# Editing the WeeCycle website

A short guide for WeeCycle staff. You don't need to know any code.

The site has an editor at `/admin/` (Decap CMS). You change text, dates and lists in forms there. When you publish, the site rebuilds in about a minute.

## What you can edit

Everything below is in the left-hand menu of `/admin/`.

| In the editor | What it changes on the site |
| --- | --- |
| **Distribution events** | Mobile Baby Essentials distributions: city, venue, address, start and end (date and time pickers), walk-up or drive-through, reservation link, food partner, canceled. They feed the home page "Next distribution" strip, the home page list, Get Help and the Distribution Calendar. |
| **Events** | WeeCycle's own events, such as WeeCycle's Whimsy, Together We(e) Rock, Birdies for Babies and community events: name, start and end (date and time pickers), place, address, short description, and a ticket or registration link. They are listed on Get Involved under "Upcoming Events". |
| **News** | News posts: headline, date (date picker), short summary, optional photo, and the post. The News page (`/news/`) and a "News" link in the footer appear once there is at least one post. |
| **Partner organizations** | The partner directory on Get Help → Partners and the partner list on the home page: name, partner type, description, accepting new clients, website, phone, counties and families served. |
| **Stories and quotes** | Quotes from families and volunteers (Taysia on the home page, Lauren on Volunteer, Cassandra on Donate). |
| **Site settings → Home page** | The home page headline (three lines, with the underlined words on line 2), the sentence under it, the Get Help and Get Involved cards, the title above upcoming distributions, the four "how it works" steps, and the Our Village title and intro. |
| Site settings → Holiday / seasonal campaign | The campaign band on the home page, and which form Donate Today uses. Turn the first switch off after the campaign ends. |
| Site settings → Impact numbers | Home page numbers, the year-by-year bars on About Us, and the annual report links |
| Site settings → Gear donations | Collection hours, Saturday collection dates (date picker), closures, accepted and not-accepted items, drop-off locations |
| Site settings → Get Help page and FAQ | Get Help intro, "What you need to know", FAQ |
| Site settings → Our Village | Monthly giving amounts and what each provides |
| Site settings → Team and board | Staff and board lists |
| Site settings → Contact details and links | Address, phone, email, the mission sentence used in search results, donation form links, volunteer, gear drive, Amazon, Shop and Partner login links, social links |

Past distributions and past events hide themselves from the site once their end time passes, even before the next rebuild. They stay in the editor, so you don't need to delete them. Delete old ones whenever the list gets long.

## Add a distribution date

1. Open **Distribution events** and click **+ Distribution event**.
2. **Title**: for your list only, e.g. "Denver – La Alma Recreation Center".
3. **City**, **Venue** and **Street address, City, CO ZIP**. The address becomes the map link.
4. **Starts** and **Ends**: pick the date and time with the calendar and clock. Times are Denver time.
5. **Format**: Walk-up, Drive-through, or both.
6. If families must reserve, switch on **Reservation required** and paste the **Reservation / pre-registration link** (it must start with `https://`).
7. Optional: **Food partner at this event**, and **Details**.
8. Click **Save**, then publish (see "Publish a change").

The home page "Next distribution" strip always shows the soonest distribution that hasn't ended. To cancel one, open it and switch on **Canceled**. It stays listed with "Canceled:" in front.

## Add an upcoming event

1. Open **Events** and click **+ Event**.
2. **Event name**, e.g. "WeeCycle's Whimsy".
3. **Starts**: pick the date and time. **Ends** is optional. If you leave it empty, the event hides 12 hours after it starts.
4. Optional: **Place**, **Address**, **Short description**.
5. Optional: **Link for tickets, registration or details** (must start with `https://`) and **Link text**, e.g. "Get tickets". Without link text, the link says "Details".
6. Click **Save**, then publish.

Upcoming events appear on Get Involved under "Upcoming Events" (`/get-involved/#events`), soonest first. Distributions don't go here; they have their own collection.

## Publish a change

On the live site (after cutover) the editor saves drafts first:

1. Make your edit and click **Save**. That saves a draft, and nothing on the site changes yet. Behind the scenes it opens a pull request in GitHub.
2. Open the **Workflow** tab. Move the draft to **Ready**, then click **Publish**.
3. The site rebuilds in about a minute. Reload the page to see it.

If an edit is invalid, the site keeps the last good version live and the rebuild reports the error. That covers a missing required field, text where a number belongs, or a link that doesn't start with `https://`. Fix the field and publish again.

## How to log in

### On the demo today (https://weecycle.elf.rolln.ai/admin/)

The editor page loads, but **sign-in is switched off on the demo**. Clicking "Login with GitHub" answers "CMS sign-in is not configured on this deployment". This is on purpose. The demo has no GitHub sign-in app, and its editor points at a placeholder repository (`weecycle/weecycle-site`) that WeeCycle will create. That way nobody can edit the shared Elf Day repository.

To try the editor today without any account, run it on a computer that has the code:

```sh
pnpm install
pnpm cms      # terminal 1: a local stand-in for GitHub (port 8081)
pnpm dev      # terminal 2: the site at http://localhost:4321
```

Open http://localhost:4321/admin/ and click **Login**. No password is needed. Changes are written straight to the files on that computer, with no draft step, and nothing goes online until someone commits and pushes them. The screenshots in [`evidence/admin-events-collection.png`](evidence/admin-events-collection.png) and [`evidence/admin-new-event-form.png`](evidence/admin-new-event-form.png) were taken this way.

### After WeeCycle owns the site (weecycle.org)

Logins use GitHub. Each editor needs their own GitHub account with write access to WeeCycle's website repository.

Set this up once (details in [cutover-runbook.md](cutover-runbook.md), steps 4 and 8, and HANDOFF.md, "Own the CMS and auth"):

1. **Repository.** Copy the site into a GitHub repository WeeCycle owns, for example `weecycle/weecycle-site`. Protect `main` against force pushes and deletion.
2. **GitHub OAuth app.** In WeeCycle's GitHub organization, go to Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://weecycle.org`
   - Authorization callback URL: `https://weecycle.org/api/callback/` (with the trailing slash)
   - Generate a client secret. Keep it in the hosting settings only, never in the repository or an email.
3. **Hosting environment variables** (Vercel → Project → Settings → Environment Variables, Production):
   - `CMS_REPO`: the repository, e.g. `weecycle/weecycle-site`
   - `CMS_BRANCH`: `main`
   - `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`: from the OAuth app (mark the secret Sensitive)
   - `SITE_URL`: `https://weecycle.org`
   - Leave `GITHUB_OAUTH_SCOPE` unset (`public_repo`) for a public repository; use `repo` only if the repository is private.

   Redeploy after setting them.
4. **Editors.** Add each staff member's GitHub account to the repository (Settings → Collaborators, or a team in the organization) with write access. Remove them there to take access away.

Then each editor logs in like this:

1. Go to https://weecycle.org/admin/.
2. Click **Login with GitHub** and approve the WeeCycle app the first time.
3. You land on the editor. If it says you don't have access, ask whoever manages WeeCycle's GitHub organization to add your account to the repository.

Signing out of the editor ends your session in that browser. To cut everyone off at once, revoke all user tokens on the OAuth app's page in GitHub.

## Photos

- Upload the largest original photo you have. The site resizes it.
- Staff photos are square JPGs named after the person, for example `morgan-seibel.jpg`. Put that name, without `.jpg`, in the staff entry's photo field.

## Things the editor doesn't change

- **The forms.** These are the contact form, donation receipt, car seat form, EZ tax credit form and newsletter sign-up. Their questions match the old WordPress and Bloomerang forms and are set in the site's code (`src/lib/forms.ts`). Submissions arrive by email at `info@weecycle.org`.
- **Page wording outside the settings above,** such as the About Us history or the Donate page text. Ask whoever maintains the code, or edit the file on GitHub.
- **Redirects from old weecycle.org addresses.** They are in `docs/url-map.csv` (HANDOFF.md, "Old URLs and redirects").
