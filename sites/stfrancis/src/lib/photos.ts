// St. Francis Center's own photos, straight from docs/photos (docs/photos.md
// says where each came from). Astro serves each as AVIF and WebP at several
// sizes. A photo can only be used if it has a description here.
// Nobody is named: no page on sfcdenver.org captions a photo with a name.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../../docs/photos/*.{jpg,jpeg,png}', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.(jpe?g|png)$/, ''), m.default]),
);

export const PISCOTTY = 'Photo by Marc Piscotty, © 2025';
// The four 2025 photos whose media captions credit Marc Piscotty.
export const credits: Record<string, string> = {
  'key-in-door': PISCOTTY,
  'key-held-up': PISCOTTY,
  'day-center-computer-help': PISCOTTY,
  'employment-desk': PISCOTTY,
};

export const alts: Record<string, string> = {
  'evening-arrivals': 'People carrying bags and bedrolls walk toward the lit Day Center doorway at dusk.',
  'information-desk': 'Two men laugh together at the Day Center information desk while other guests talk behind them.',
  'outreach-on-the-street': 'A smiling man in a gray hoodie talks with an Outreach worker in a green St. Francis Center shirt on a downtown Denver sidewalk.',
  'employment-desk': 'A staff member at an office desk writes on a form while a woman sits across from him.',
  'key-held-up': 'A smiling woman in a pink shirt and a dark cap holds her new keys and a green, house-shaped St. Francis Center key fob toward the camera.',
  'key-in-door': 'A hand turns a key in an apartment door lock. A green, house-shaped St. Francis Center key fob hangs from the key ring.',
  'volunteer-laundry': 'A smiling older volunteer stands in the Day Center laundry room among washers, clothes, and supplies.',
  'intake-office': 'The intake office, with staff at their desks.',
  'laughing-in-day-center': 'A man in a black beanie laughs in the Day Center, with other guests around him.',
  'day-center-computer-help': 'A staff member at a desk helps a woman in a pink shirt and cap at a computer. Both look at the screen.',
  'mail-sorting': "Hands flip through a stack of guests' mail.",
  'storage-shelves': "Rows of metal shelves hold guests' belongings in tied plastic bags.",
  'storage-bag': 'A hand carries a tied bag with a numbered tag out of the storage room.',
  'outreach-handshake': 'A close view of a handshake. One man wears an Outreach shirt, and the other holds a cardboard sign.',
  'portrait-glasses': 'An older man with glasses smiles softly inside the Day Center.',
  'peace-sign': 'An older man in glasses and a white T-shirt smiles and holds up a peace sign in the busy Day Center hall.',
  'portrait-under-awning': 'A young man in a maroon cap smiles under the St. Francis Center awning.',
  'st-francis-chapel': 'An older photo of the building, with a sign over the door that reads St. Francis Chapel, 2323 Curtis.',
  'staff-group': 'The St. Francis Center staff sit and stand together for a group photo.',
  'apartments-west': 'The front of St. Francis Apartments West: modern siding, orange railings, and the building sign.',
  'two-women-hug': 'Two women hug and smile at the camera in the Day Center.',
  'clothing-room': 'A man smiles while looking through racks of donated shirts in the clothing room.',
  'volunteer-message-board': 'A smiling volunteer in blue gloves writes on the Day Center whiteboard.',
  'volunteer-folding-clothes': 'A volunteer with a name badge stands at shelves of folded T-shirts in the clothing room.',
  'curtis-street-building': 'The Day Center at 2323 Curtis Street: brick and white walls, and a maroon awning that reads St. Francis Center, with downtown towers behind.',
  'key-ok-sign': 'A smiling man in a brown T-shirt holds up a green, house-shaped key fob and makes an OK sign in a bright hallway.',
  'safe-outdoor-space-aerial': 'The Safe Outdoor Space from above in 2021: rows of red tents in a parking lot beside a green campus.',
  'warren-church-framing': 'Inside the historic Warren Methodist Church during its conversion in 2020: wood framing under tall arched windows.',
};
