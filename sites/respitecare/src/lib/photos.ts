// Respite Care's own photos, straight from docs/photos (docs/photos.md says
// where each came from). Astro serves each as AVIF and WebP at several sizes.
// A photo can only be used if it has a description here. Nobody is named: a
// file name on the live site is not permission, and these are children.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../../docs/photos/*.jpg', { eager: true });
// A retouched copy replaces the original on the site. Only one so far: the
// Horse Camp photo with the volunteer's name badge blurred (docs/photos.md).
const retouched = import.meta.glob<{ default: ImageMetadata }>('../assets/retouched/*.jpg', { eager: true });
const byName = (g: Record<string, { default: ImageMetadata }>) =>
  Object.entries(g).map(([p, m]) => [p.split('/').pop()!.replace(/\.jpg$/, ''), m.default] as const);
export const photos: Record<string, ImageMetadata> = Object.fromEntries([...byName(files), ...byName(retouched)]);

export const alts: Record<string, string> = {
  'boy-bowling-pins': 'A boy lies on the gym floor laughing, arms flung wide, surrounded by bright plastic bowling pins and cones.',
  'horse-camp-girl-on-horse': 'At Horse Camp, a girl in a purple riding helmet sits on a palomino horse while volunteers steady her, one of them laughing.',
  'wilderness-camp-helmet-wheelchair': 'At Wilderness Camp, a camper in a blue climbing helmet and a red shirt laughs from a wheelchair on a wooded trail, two more campers walking behind.',
  'girl-playground-tractor': 'A girl grins as she crawls out of a yellow tractor-shaped play tunnel on a playground.',
  'girl-smiling-hands': 'A girl with braids smiles straight at the camera, her hands held up under her chin.',
  'staff-holding-girl-gym': 'A staff member smiles as she holds a little girl dressed in pink in the gym, a painted mural of kids playing basketball behind them.',
  'staff-hug-girl-tablet': 'Outdoors under a cloudy sky, a staff member hugs a smiling girl in green glasses who holds a tablet.',
  'day-camp-two-friends': 'Two young friends sit on the grass with their arms around each other, holding snack cups and smiling.',
  'toddler-glasses-tunnel': 'A toddler in glasses grins as he crawls out of a red and yellow play tunnel.',
  'boy-beanbag-laughing': 'A boy laughs in a big green beanbag chair.',
  'teens-shaving-cream': 'Teens and a staff member make shaving-cream art together at a long table.',
  'wilderness-camp-rock-climbing': 'Two climbers, roped in and wearing helmets, work their way up a sunny granite slab, one reaching to help the other.',
  'horse-camp-boy-helmet': 'A boy in a blue riding helmet and glasses looks back over his shoulder and smiles.',
  'wilderness-camp-group': 'Campers and counselors crowd together in front of a big boulder at Wilderness Camp, all smiling.',
  'therapy-dog-boy': 'A boy sits beside a fluffy therapy dog during a visit.',
  'timnath-building-aerial': 'From the air, the new Respite Care building in Timnath: timber gables, one-story wings, a playground, and open plains behind.',
  'grand-opening-tour-lobby': 'Visitors tour the bright new lobby beside the Seeds of Gratitude wall of dandelion seeds.',
  'grand-opening-ribbon-cutting': 'Staff in red shirts gather at the new front doors as a child helps cut the red ribbon.',
  'grand-opening-entrance': 'Staff and board members stand in front of the timber entry under the Respite Care sign on opening day.',
  'football-volunteer-handoff': 'A volunteer in a green football shirt hands a football to a toddler on a sidewalk drawn with chalk.',
  'garden-shed-volunteers': 'Three volunteers smile beside the brightly painted garden shed.',
  'toddler-red-heart': 'A toddler sits on a green mat holding up a big red paper heart.',
  'boy-laughing-bounce-house': 'A little boy laughs hard in a bounce house.',
  'staff-group': 'A big group of Child Care Specialists gathered together in a conference room, smiling.',
  'staff-boy-medal': 'A staff member laughs with a boy who is wearing a medal.',
  'teen-girl-on-lawn': 'A teen girl in a purple shirt grins on the lawn at the new building, a pond behind her.',
  'toddler-laughing-floor': 'A toddler sits on the carpet, laughing.',
  'boy-gait-trainer-playground': 'A young boy smiles from his green gait trainer on a playground path.',
  'swing-with-staff': 'A child swings high in a park while a staff member stands ready to push.',
  'construction-timber-frame': 'The timber frame of the new building’s entry, standing before the walls went up.',
  'beam-signing': 'A supporter kneels to sign a steel beam for the new building with a marker.',
  'camp-bench-staff-kids': 'Two staff members and two kids share a bench at a mountain camp, eating and laughing.',
  'staff-hug-boy': 'A staff member hugs a grinning boy from behind, cheek to cheek.',
  'katies-garden-group': 'Kids, two of them in wheelchairs, and staff gather under the Katie’s Garden arch.',
  'volunteers-pool': 'Volunteers and kids in goggles in a swimming pool together.',
  'football-volunteer-chalk': 'A college football player crouches on a sidewalk with a toddler, a football, cones, and chalk drawings around them.',
  'toddler-yellow-tunnel': 'A toddler cheers with both arms up inside a yellow play tunnel.',
  'wilderness-camp-trail-wheelchair': 'At Wilderness Camp, a staff member guides a boy in a wheelchair along a trail through aspens and wildflowers.',
  'petting-a-horse': 'A teen leans over a wooden fence to rest his head on a pony’s neck.',
  'dress-up-butterfly': 'A girl in a pink dress and a tiara is held by a staff member in butterfly face paint and wings.',
  'football-volunteer-bench': 'A college football player and a teen sit side by side on a bench, talking.',
  'football-volunteer-bubbles': 'A college football player blows bubbles with a toddler girl on a sidewalk.',
  'boy-garden-harvest': 'A boy in the Respite garden holds up a squash in one hand and a toy sword in the other.',
  'volunteer-tricycle': 'A volunteer in a Rams shirt bends to guide a toddler in a pink helmet on a tricycle.',
  'police-dog-visit': 'A police officer visits with his black dog, and a girl in striped leggings reaches out to pet it.',
  'hike-wheelchair-staff': 'A boy in a wheelchair and two staff members smile on a forest trail.',
  'timnath-lawn-carrot': 'On the lawn of the new building, an older woman helps a boy hold a carrot.',
  'grand-opening-sticker': 'A hand holds up a Respite Care Grand Opening sticker in front of the new building.',
  'prom-pink-dress': 'A young woman in a pink gown stands as a man pins on her corsage at a dance.',
  'day-camp-hug': 'A girl and a volunteer hug and laugh together at Day Camp.',
};

// The default focal point when a page gives no pos. Faces must stay whole and
// above the painted edges at every size (scripts/check-faces.mjs).
export const focus: Record<string, string> = {
  'boy-bowling-pins': '50% 40%',
  'girl-smiling-hands': '62% 30%',
  'staff-holding-girl-gym': '50% 38%',
  'staff-hug-girl-tablet': '50% 40%',
  'day-camp-two-friends': '50% 22%',
  'toddler-glasses-tunnel': '50% 36%',
  'boy-beanbag-laughing': '50% 26%',
  'teens-shaving-cream': '50% 40%',
  'wilderness-camp-rock-climbing': '50% 12%',
  'horse-camp-boy-helmet': '50% 10%',
  'wilderness-camp-group': '50% 30%',
  'therapy-dog-boy': '50% 35%',
  'timnath-building-aerial': '50% 45%',
  'grand-opening-tour-lobby': '50% 45%',
  'grand-opening-ribbon-cutting': '50% 30%',
  'grand-opening-entrance': '50% 55%',
  'football-volunteer-handoff': '50% 35%',
  'garden-shed-volunteers': '50% 35%',
  'toddler-red-heart': '50% 50%',
  'boy-laughing-bounce-house': '50% 30%',
  'staff-group': '50% 50%',
  'staff-boy-medal': '50% 30%',
  'teen-girl-on-lawn': '50% 22%',
  'toddler-laughing-floor': '50% 35%',
  'boy-gait-trainer-playground': '50% 30%',
  'swing-with-staff': '50% 35%',
  'construction-timber-frame': '50% 40%',
  'beam-signing': '50% 40%',
  'camp-bench-staff-kids': '50% 45%',
  'volunteers-pool': '50% 55%',
  'football-volunteer-chalk': '50% 45%',
  'wilderness-camp-trail-wheelchair': '50% 30%',
  'toddler-yellow-tunnel': '50% 30%',
};
