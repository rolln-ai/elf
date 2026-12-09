// Roice-Hurst's own photos. Whole photos come straight from docs/photos (see
// docs/photos.md); "pair" photos are the crops scripts/pairs.mjs makes, with
// the gap between person and pet at exactly half the width.
import type { ImageMetadata } from 'astro';
const whole = import.meta.glob<{ default: ImageMetadata }>('../../docs/photos/*.{jpg,jpeg,png}', { eager: true });
const cropped = import.meta.glob<{ default: ImageMetadata }>('../assets/pairs/*.jpg', { eager: true });
const byName = (files: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.(jpe?g|png)$/, ''), m.default]));
export const photos: Record<string, ImageMetadata> = byName(whole);
export const pairs: Record<string, ImageMetadata> = byName(cropped);
// Pair photos with no clean gap between the person and the pet. A seam would
// run through someone, so these are shown whole, with the two names joined.
// Aubrey crouches right behind Andy, and Zebulon is hugging Juniper.
export const wholePairs = new Set(['aubrey-and-andy', 'zebulon-and-juniper']);

export const alts: Record<string, string> = {
  // pairs
  'killian-and-cypher': 'Killian Odom, an adoption and behavior counselor, sits on the shelter floor in a navy Roice-Hurst hoodie with one arm around Cypher, a white dog.',
  'amber-and-big-rufus': 'Big Rufus, a tan senior dog, stands on a leash held by Amber Dawson, the shelter manager, who sits smiling on a bench under a tree.',
  'aubrey-and-andy': 'Andy, a white and tan dog in a rainbow collar, leans against Aubrey Romero, an adoption and behavior counselor in a cap and braids, who crouches behind him on the lawn.',
  'volunteer-and-dog': 'A black dog stands in a blue kiddie pool on the lawn and sniffs the cupped hands of a young volunteer with a braid, who crouches beside it.',
  'leigh-and-rune': 'Leigh Ashman, the resource advancement officer, beams in a denim jacket as she crouches with both hands on Rune, a gray-muzzled senior dog who gazes up at her.',
  'caitlyn-and-spoinkey': 'Caitlyn Murphy, the veterinary services manager, in navy scrubs, holds up Spoinkey, a tabby cat with wide yellow eyes.',
  'zebulon-and-juniper': 'Zebulon Miracle, the chief executive officer, in a blue shirt, crouches in a grassy yard and hugs Juniper, a white and brown dog.',
  'behavior-dog-and-cat': 'Two studio portraits side by side: a small shaggy dog, mouth open, beside a leopard-print ball, and an orange tabby cat lying down with the tip of its tongue out. Photos by James Lout Photography.',
  'leonard-and-jack': 'A volunteer in a blue jacket and cap stands with a cream shepherd on a red leash beside the outdoor kennels.',
  // whole photos
  'campus-shelter-front-entrance': 'The front of the shelter at 362 28 Road: a pale green building with a green awning, a red Roice-Hurst Humane Society sign, a bistro table, and a red bench in winter sun.',
  'corporate-vineyard-adoption-event-booth': 'A Roice-Hurst adoption booth under red shade sails at a vineyard, with a puppy in a pen, the mobile clinic van, and mesas behind.',
  'happytails-pancake-and-adopter': 'Pancake, a small white dog, on a red leash beside his adopter outside the shelter in winter.',
  'happytails-billie-jude-adventure-cat-with-owner': 'Billie Jude, a black cat in a rainbow harness, hugged by her owner on a desert overlook.',
  'corporate-concert-crowd-with-border-collie': 'A crowd in lawn chairs at an outdoor benefit concert in evening light. A man in a plaid shirt pets a black and white border collie.',
  'corporate-sponsor-volunteers-in-capes-at-event': 'Two women in red capes high-five over a sponsor table at an outdoor event.',
  'legacy-white-dog-at-sunset-pond': 'A small white dog in a red harness stands by a pond at sunset, with cattails and a big tree.',
  'donate-newborn-kitten-in-gloved-hands': 'A newborn tabby kitten, eyes shut, held in teal-gloved hands above a carrier.',
  'donate-worm-yellow-lab-puppy-held': 'A yellow lab puppy held against a staff member’s maroon shirt, looking at the camera.',
  'rocket-puppy-in-cone-in-isolation': 'Rocket, a brown and white puppy, rests in a cone inside a steel kennel while recovering from parvo.',
  'crisis-shepherd-pup-in-kennel': 'A young shepherd mix smiles through a kennel gate as a hand scratches its chin.',
  'volunteer-gray-pit-mix-on-gravel-yard': 'A blue-gray dog stands on a gravel play yard in morning sun, looking at the camera.',
  'volunteer-girl-and-dog-at-kiddie-pool': 'A young volunteer crouches by a blue kiddie pool and offers her hands to a black dog standing in the water.',
  'about-smiling-pit-mix-on-leash': 'A fawn and white dog with a huge open-mouth grin looks up from a sidewalk on a leash.',
  'smartgiving-tula-spotted-pit-mix': 'A white dog with dark ear patches and freckles lies on gravel, looking up and smiling.',
  'wishlist-black-white-dog-on-lawn': 'A black and white dog with one blue eye, tongue out, stands on a sunny lawn with fall leaves.',
  'wishlist-donation-station-shed': 'The green Donation Station shed in the shelter parking lot.',
  'behavior-studio-shih-tzu-calendar-portrait': 'A studio portrait of a small shaggy dog, mouth open, beside a leopard-print ball. Photo by James Lout Photography.',
  'behavior-studio-orange-fold-cat-calendar-portrait': 'A studio portrait of an orange tabby cat lying down with the tip of its tongue out. Photo by James Lout Photography.',
  'legacy-mia-tuxedo-cat-on-blanket': 'A long-haired black and white cat lies on a gray blanket in soft window light.',
  'legacy-mobile-vet-clinic-truck': 'The mobile veterinary clinic, a white box truck wrapped with the Roice-Hurst logo and a row of pet photos.',
  'corporate-office-cat-in-bow-tie': 'A black cat in a red bow tie sits on an office desk.',
  'corporate-gray-longhair-cat-in-bed': 'A gray long-haired cat with gold eyes peers out of a fluffy white cat bed.',
  'clinic-kahlessi-hound-mix-closeup': 'A tan hound mix in a red harness looks up into the camera in warm evening light.',
  'homewardhounds-kennel-shelters-panorama': 'A row of small white kennel buildings with paw prints behind a chain-link fence, with bare winter trees.',
  'home-frijole-kitten-closeup': 'A gray and white kitten with blue eyes, in a tight close-up.',
  'home-black-puppy-portrait': 'A black puppy with a white chest looks up at the camera from a tile floor.',
};
