// Full Circle's own photos (docs/brief.md, section 6). Use only these.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.jpg$/, ''), m.default]),
);
export const alts: Record<string, string> = {
  'building-front-winter': 'Full Circle’s long grey clapboard building on 7th Street, with red-orange trim, round painted signs on the front wall, and snow along the roof edge and sidewalk.',
  'building-signs-migratory-species': 'Round painted signs on the front of the building: the Full Circle of Lake County seal and bilingual Migratory Species and Especies Migratorias panels.',
  'youth-hike-summit-rocks': 'Five kids in jackets, seen from behind, stand on a rocky mountain summit looking out over a wide valley under big clouds.',
  'youth-bikes-aspens': 'About eight young people in bike helmets stand with their mountain bikes on a path through bright gold aspens, most of them smiling at the camera.',
  'youth-sledding-tubes': 'Kids piled on snow tubes at the bottom of a sledding hill, pines and blue sky behind them.',
  'ice-skating-huck-finn-rink': 'Kids skate on an outdoor rink under a bright blue sky, with town buildings and mountains behind.',
  'ice-rink-wide': 'A wide view of the outdoor rink, with skaters and a few skate trainers on the blue ice.',
  'girls-laughing-on-ice': 'Two middle school girls sit on the ice at the rink, laughing, during a 7th and 8th grade girls group skating day.',
  'boy-skating-with-trainer': 'A grinning boy in a blue hoodie pushes a blue skate trainer across an outdoor rink at dusk, snowbanks behind him.',
  'boys-in-pine-forest': 'Three boys in a pine forest, the nearest one smiling up at the camera.',
  'two-boys-thumbs-up': 'Two boys at an indoor pool, one in glasses giving a thumbs up.',
  'boy-holding-kitten': 'A boy in a hoodie holds a small kitten wrapped in a towel.',
  'youth-group-circle-indoors': 'Teens and a group leader sit in a circle on couches and the floor of a bright room with tall arched windows.',
  'fourth-fifth-grade-collage': 'Four photos of 4th and 5th graders: a sleepover pile, girls on phones, two girls playing chess, and boys in a gym.',
  'thank-you-vail-beaver-creek-collage': 'A thank-you collage to Vail and Beaver Creek: a summit hike, a climbing wall, a group outdoors, and the ice rink.',
  'eudelia-contreras-portrait': 'Eudelia Contreras smiling, seated on a dark couch with patterned pillows.',
  'staff-eudelia-contreras': 'Eudelia Contreras laughing with cotton candy in front of the rainbow mountain mural.',
  'staff-jennifer-young': 'Jennifer Young in a straw hat tossing pink cotton candy in front of the mural.',
  'staff-lisa-sandoval': 'Lisa Sandoval smiling with a cone of cotton candy in front of the mural.',
  'staff-stacy-contreras': 'Stacy Contreras laughing and holding pink cotton candy in front of the mural.',
  'staff-adriana-rodriguez': 'Adriana Rodriguez, in a green top, takes a bite of heart-shaped cotton candy in front of the mural.',
  'staff-angel-martinez': 'Angel Martinez with his arms up, smiling at tossed cotton candy, the mural behind him.',
  'staff-zulay-castrillon': 'Zulay Castrillon smiling widely, holding cotton candy in front of the mural.',
  'staff-cotton-candy-mural': 'A Full Circle staff member in a Full Circle T-shirt and glasses eats cotton candy in front of the mural.',
};
