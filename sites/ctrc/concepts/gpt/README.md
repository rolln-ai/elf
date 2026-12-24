# High Five

Five strokes pick up the high five between Dakota and a volunteer and reappear over the raised hands in the arena. The same five shapes open into a group portrait of the herd, with retired horse Saunder and mini donkey Dilly alongside the riding horses.

## Type and layout

Archivo Black echoes the wide, weighty letters in CTRC’s Colorado wordmark. Atkinson Hyperlegible Next keeps phone numbers, directions, the rest of the mission, and Sarah’s words legible with distinct letter shapes. Both are local Latin WOFF2 files under the accompanying OFL licenses. Archivo Black comes from the Google Fonts family via Fontsource, and Atkinson comes from the hub’s Fontsource package.

Every section uses twelve columns in a 90% container capped at 1,380 pixels. The mission runs the full width, with its closing clause tucked into the space at the end of the second line. The lead photo starts below both lines. At phone widths the clause gets its own lines, and the three priority links stay in the open. The program list links straight to CTRC. The two stories pair names with their actual photographs, and the giving section translates a gift into a class for one rider.

## Color and contrast

Relative luminance ratios computed from the sRGB values, rounded to two decimals.

| Role | Background | Text or UI and ratio |
| --- | --- | --- |
| CTRC blue field, primary controls | #105378 | White #FFFFFF 8.30, ice #E3F2FA 7.25, green #A0CE4E underline 4.52 |
| Deep utility and footer, control hover | #0A3650 | White 12.68, ice 11.08, sky #6EC1E4 icons 6.29 |
| Warm paper | #FAF9F5 | Ink #1D252C 14.73, blue 7.88 |
| Ice volunteer section | #E3F2FA | Ink 13.56, deep 11.08, blue 7.25 |
| Gift | #A0CE4E | Ink 8.45, blue surround 4.52 |
| Gift hover | #6EC1E4 | Ink 7.69, blue surround 4.11 |
| Volunteer hover | #FFFFFF | Deep 12.68 |

Focus rings are white against dark fields and blue against light ones. The fan is decorative. Motion follows each photograph’s position in the viewport. The five strokes lift together and settle, and the herd portraits straighten as they enter. With reduced motion or without CSS view timelines, the complete marks and upright photographs stay still. No scripts run on the homepage.

## Inner pages

- **Programs** would pair each lesson photo with format, age, fees, and the corresponding next step.
- **Become a Participant** would lead with eligibility, ground lessons, the application, and the waitlist process.
- **Volunteer** would place the age and screening rules alongside the application, then cover roles and training.
- **Meet the Herd** would expand the group portrait into named profiles with CTRC’s descriptions.
- **Retired Horse Sanctuary** would follow Saunder’s story with accreditation and the other retirees.
- **Be a Horse Hero** would connect the monthly options to actual horse care.
- **Donate** would open with the $55 example and link to the existing NeonCRM form.
- **Stories** would keep one subject’s words and photograph together, with the headline above each photograph.
- **About and History** would open with the farm, its founding, and PATH Intl. accreditation.
- **Contact** would put the address, directions, telephone, and office hours first.

## Sources and judgment calls

Photography and logo come from the supplied CTRC photo inventory. The lead uses dakota-riding-2, followed by abraham-speech-2, sarah-grooming-magic, herd-roarke, herd-trigger, herd-handsome, sanctuary-saunder, herd-dilly, and lesson-arena-team-1. The source images retain their original credits in the WebP copies. The supplied logo PNG has a white background. Grayscale, inversion, and screen blending leave the wordmark white on blue. The wide lead uses a top crop to keep the high five in view.

[Mission](https://ctrcinc.org/), [Dakota](https://ctrcinc.org/2026/06/23/2025-child-rider-of-the-year-dakota/), [ages](https://ctrcinc.org/about/), [Sarah](https://ctrcinc.org/2026/12/14/sarahs-happy-place/), [volunteer requirements](https://ctrcinc.org/become-a-volunteer/), [herd](https://ctrcinc.org/meettheherd/), [Saunder](https://ctrcinc.org/retired-horse-sanctuary/), [lesson fees](https://ctrcinc.org/becomeasupporter/), and [gift example](https://ctrcinc.org/2026-paint-the-pony/) come from CTRC’s local crawl and shared brief. The $55 example is set as a sentence. The header uses Donate as assigned and the closing action uses Give a gift. Links go to the supplied destinations. No forms are embedded or submitted.

### Suggested edits

Keep the supplied mission verbatim for review. Consider adding the serial comma after “psychological” and hyphenating “well-being” and “equine-assisted.” Consider “2½” and “90s” in the youngest riders sentence. About and Contact disagree on southeast versus southwest Longmont. Use the street address until CTRC reconciles them.

## Reproduce

Open `index.html` directly. With the root’s pinned dependencies installed, run `timeout 180 node sites/ctrc/concepts/gpt/screens/shoot.mjs` from the repository root. The script captures desktop and phone first views, loads every photograph with reduced motion for full views, and checks the layout across laptop, tablet, and phone sizes.
