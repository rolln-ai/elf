# Dusk to morning, through our doors (blend)

Haydn liked two concepts: "Dusk to morning on Curtis Street" (`gpt-alt`, GPT-6.2 Sol) and "Through our doors" (`fable`, Claude Fable 5.2). He asked for the header layout of the first, then the content and animations of the second, cleaned up. Claude Opus 5.5 assembled this from the two folders. All copy is taken word for word from those two concepts, and both took it from sfcdenver.org.

## What comes from where

| Part | Source |
| --- | --- |
| Masthead, dusk photo, headline, Visit the Day Center panel with today's hours, the light under the door | gpt-alt |
| Type (Source Serif 4 and Atkinson Hyperlegible Next, self-hosted), night-to-daylight palette, button styles, phone dock layout | gpt-alt |
| The goal sentence with its four underlined phrases, Everyone is welcome, the hours sign, Outreach, Employment Services, Housing, David's quote over the apartment key, Volunteer, Give, footer links | fable |
| The Day Center double doors with the seal, and the Employment Services photo doors | fable |

The page keeps gpt-alt's arc: it opens at dusk, gets lighter section by section, and closes dark again in the footer.

## What was cut or cleaned up

- **Fewer doors.** Fable put a door over every room photo, including one that opened on page load. Only the two doors that mean something remain: the Day Center entrance, and the Employment Services doors, which are photos of St. Francis Center's real doors.
- **The doors finish open and clear.** In fable, open doors stopped at 95 degrees and left a sliver over the photo. Here they fade out as they finish swinging, and they finish while the whole photo is still on screen.
- **Three motions, all tied to scroll.** The light under the door spreads, the goal phrases underline as you read, and the two doors open. Nothing moves on load. There's no button lift, smooth scrolling, or shading animation. With reduced motion, or in browsers without scroll-driven animations, the doors are simply open.
- **One hours system.** The hero shows today's hours, and "Weekly hours" jumps to the full sign, which marks today's row. The phone dock shows "Open until 3 pm", "Opens today at 7 am", or "Opens tomorrow at 7 am", all in Denver time, including the noon close on the third Wednesday (`today.js`).
- **No Google Fonts.** Everything is served from this folder.
- **The housing photo is a plain photo, not a door,** so the key-in-door photo that follows has room to land.
- **"Take a tour"** moved to the Give section, since it's for donors and volunteers.

## Run and check

From the repo root:

```sh
node sites/stfrancis/concepts/blend/screens/shoot.mjs
```

It serves the folder on a local port and saves the four screenshots, with reduced motion on so the doors rest open. To see the doors move, serve the folder with any static server and scroll. Browsers without scroll-driven animations show the doors already open.

Checked at 390, 768, 1024, and 1440 px: no horizontal scroll, one h1, alt text on every image, no broken images, no outside requests, and no em dashes.

Credits: the key and Employment Services photos are by Marc Piscotty, © 2025.
