# Editing the Westside CARES website

The site has a simple editor at `/admin/` (Decap CMS). Every change is saved to the website's GitHub repository as a draft, and goes live when you press **Publish**. Nothing is stored in a database, and nothing costs money to keep.

## What you can edit

| In the editor | What it changes |
| --- | --- |
| **Hours, closures and alerts → Closure alert banner** | The green strip above every page ("We do our best to post closure alerts in the top green banner"). Turn it on, write one sentence, and optionally set a last day. It hides itself after that day. |
| **Hours, closures and alerts → Service area, hours and closures** | Your open days and times (they drive the "Open today until 12:30 pm" line in the header, on the home page and on every Get Help page), the closures list, the service area and the weather policy. |
| **Site settings → Home page** | Every line on the home page, the portraits and their descriptions, the giving rows, and the Colorado Gives Day row (with an end date). |
| **Site settings → Contact details and links** | Address, phone, email, and every outside link: PayPal, Colorado Gives, Give Pikes Peak, Empty Stocking Fund, the Bonfire shop, the Amazon wish list, King Soopers, Vehicles for Charity, the Mailchimp sign-up, the rack card. |
| **Get Help pages** | Food (the pantry schedule, SNAP, the hot meal), Clothing/Hygiene/Mail, Health (nurses and providers), Rent & Utilities, Seasonal Programs, Referrals (each category is a section). |
| **Give Help, Donate and Volunteer pages** | Financial donations (tax credit, IRA, will, vehicle, shop), in-kind needs lists, the volunteer status, the inquiry page. |
| **About pages** | About, History, Membership & Leadership (faith communities, board, staff), Annual Reports & 990s, Newsletters & Videos, the Events page intro, the Feast of Saint Arnold sponsors. |
| **Events** | One entry per event. |
| **News** | One entry per news post. |

## Closures

1. Open **Hours, closures and alerts → Service area, hours and closures**.
2. Under **Closures**, press **Add**, pick the date, write what it is ("Thanksgiving"), and choose Holiday or Staff training.
3. Publish. Closures whose date has passed drop off the site by themselves. On a closure day the site says, for example, "Closed Thursday, December 24: Christmas Day (observed)".

To change your regular hours, edit **Open days and times** on the same screen. Times are 24-hour, like `09:30` and `12:30`.

## A closure alert for today (snow day)

1. Open **Closure alert banner**, switch on **Show the banner**, and write one sentence, for example "Westside CARES is closed today because of snow."
2. Set **Last day to show it** to today, so it removes itself tomorrow.
3. Publish. The site rebuilds in about a minute.

## Add an event

1. **Events → New Event**. Give it a name, start and end (Denver time), a place and a short description.
2. Add links for tickets or details. Links must start with `https://`.
3. Publish. It shows as upcoming until it ends, then moves to **Past Events** by itself. Add a recap and a photo-album link afterward if you like.

## Add a newsletter

**About pages → Newsletters & Videos → Newsletters → Add**, newest first. Upload the PDF under **Media** first, or paste its link.

## Publish a change

The editor works in drafts. **Save** keeps your draft. **Set status → Ready** and then **Publish** makes it live. The site rebuilds on its own; give it a minute or two.

## How to log in

### On the preview today (https://westsidecares.elf.rolln.ai/admin/)

Log-in is switched **off** on the volunteer-built preview, so nobody can change the preview's code repository. The editor page loads and shows every field, but signing in answers "CMS sign-in is not configured". That's deliberate.

### After Westside CARES owns the site

1. Put this folder in a GitHub repository Westside CARES owns.
2. Create a GitHub OAuth app in that organization, with the callback `https://<your-domain>/api/callback/`.
3. In the hosting project, set `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` (see `.env.example`), then redeploy.
4. Give each editor write access to the repository. GitHub decides who can publish.

## Photos

Upload photos in the editor (they go to `src/assets/photos/`), and the site makes small, fast versions of them on its own. Please describe each photo for people who can't see it. For portraits of neighbors: describe what is visible, never a name or a need.

## Things the editor doesn't change

The page layout, colors and fonts, the navigation, and the old-URL redirects (`docs/url-map.csv`, then `pnpm redirects`). Ask a developer, or email haydn@rolln.ai.
