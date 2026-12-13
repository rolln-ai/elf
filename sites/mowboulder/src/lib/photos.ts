// Meals on Wheels of Boulder's own photos, straight from docs/photos
// (docs/photos.md says where each came from). Astro serves each as AVIF and
// WebP at several sizes. A photo can only be used if it has a description
// here. Nobody is named: a file name on the live site is not permission.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../../docs/photos/*.{jpg,jpeg,png}', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.(jpe?g|png)$/, ''), m.default]),
);

export const alts: Record<string, string> = {
  'delivery-snow-three-laughing': 'Snow falling at an open front door: a smiling client in a blue top stands between two laughing volunteers, one in a pink knit hat holding out her meal tray, the other in a bright patterned knit hat.',
  'morning-crew-packing': 'Three volunteers in the steel kitchen smile at the camera from the packing line, trays of meals on the counter in front of them.',
  'drivers-picking-up-meals': 'Two volunteer drivers in knit hats grin over a counter stacked with meal trays and brown lunch sacks, ready to head out.',
  'visit-living-room': 'Inside a client’s living room, she sits on her sofa in a patterned sweater while a driver in a bright knit hat kneels to talk with her and a volunteer leans in.',
  'client-at-door-with-meal': 'An older man in a plaid shirt stands in his doorway holding his meal tray and lunch sack, laughing.',
  'cafe-group-lunch': 'A table of diners at the Eat Well Café smiling at the camera over their lunches.',
  'niche-market-storefront': 'The Niche Market storefront at 3701 Canfield St., its windows reading Home Made To-Go, Groceries, Pies, Soups, and Quiches.',
  'happy-sacks': 'Brown lunch sacks decorated by hand with smiley faces, flowers, and a note that reads “I hope you enjoy lunch and your DAY!”',
  'delivery-door-tray-trio': 'A client in a checked shirt holds her meal tray and sack in her doorway, a man behind her and a volunteer in a turquoise shirt beside her.',
  'delivery-laughing-at-door': 'A white-haired client and a volunteer in pink laugh together as a lunch sack changes hands at the door.',
  'delivery-snow-conversation': 'A client in a white top and blue knit cap talks with the driver at her door while snow falls.',
  'delivery-snow-porch-greeting': 'A client in a blue scarf greets the volunteers on her porch in the snow.',
  'delivery-porch-steps-dog': 'Volunteers on a client’s porch steps, a meal tray in hand, her small dog at her feet.',
  'client-smiling-on-porch': 'A white-haired client in purple smiles at a visitor on her porch.',
  'delivery-doorway-sack': 'A client in teal at her open door with a sack and tray, two volunteers on the step.',
  'delivery-tray-handoff': 'A driver in a cap hands a meal tray to a client in orange seated just inside her door.',
  'driver-car-meal-bag': 'A driver at his open car door lifts meals out of an insulated bag.',
  'client-laughing-armchair': 'A white-haired woman in black glasses laughs in a patterned armchair.',
  'client-seated-at-home': 'An older woman in a navy scarf sits at home with a quiet smile.',
  'woman-green-sweater-smiling': 'A woman in a green sweater with a big smile.',
  'volunteer-client-selfie-garden': 'A volunteer and an older woman in a floral top take a selfie together outdoors under a blue sky.',
  'kitchen-loading-hot-meals': 'Two men in the steel kitchen load foil pans of hot meals into an insulated bag.',
  'kitchen-packing-trays': 'A volunteer packs meal trays at the kitchen counter.',
  'volunteers-with-sacks': 'Three volunteers hold up stacks of brown lunch sacks.',
  'volunteers-aprons-kitchen': 'Two volunteers in aprons stand arm in arm in the kitchen.',
  'staff-trio-kitchen': 'Three women smile together by the kitchen doors.',
  'chefs-cooking': 'Two chefs in black jackets and caps work at the kitchen line.',
  'morning-prep-line': 'Morning prep volunteers at the steel tables in the kitchen.',
  'valentine-cards': 'Handmade valentines for clients, one reading You are LOVED.',
  'pie-volunteers': 'Volunteers make pies at a long floured table.',
  'cafe-volunteers': 'Three Eat Well Café volunteers smile behind the counter.',
  'cafe-diner-with-lunch': 'A man at a café table with a plated lunch, a flower mural behind him.',
  'cafe-tray-smile': 'An older man in a cap holds his café tray and smiles.',
  'cafe-table-two-diners': 'Two men share lunch at a window table with flowers.',
  'cafe-mural-room': 'The café dining room, with its painted peach-blossom mural.',
  'niche-market-cashier': 'A volunteer cashier at The Niche Market register.',
  'meal-tray-bowtie-pasta': 'A delivered meal tray from above: bowtie pasta and vegetables, with a fork on a napkin.',
  'meal-tray-pasta-bake': 'A meal tray of baked pasta and vegetables.',
  'meal-tray-chicken': 'A meal tray with chicken, potatoes, and vegetables.',
  'quiche-slice': 'A Think Goodness quiche with one slice lifted out.',
  'fruit-pie': 'A fruit pie with a server and a striped towel.',
  'veggie-soup': 'A bowl of vegetable soup.',
  'quiche-salad-plate': 'Quiche and salad on a plate, sunflowers behind.',
  'building-exterior': 'The Meals on Wheels of Boulder building on Canfield Street, with its flag and sign.',
  'building-check-presentation': 'A group outside the building with a red car and a big check, autumn trees behind.',
  'patio-brick': 'An engraved patio brick that reads Meals on Wheels of Boulder, Est. 1969.',
  'summer-concert-patio': 'A band plays on the patio.',
  'ice-cream-social': 'An outdoor ice cream social, with people hugging by the patio wall.',
};

// Where the focal point sits, so crops keep faces in frame.
export const focus: Record<string, string> = {
  'delivery-snow-three-laughing': '50% 40%',
  'morning-crew-packing': '50% 45%',
  'visit-living-room': '50% 30%',
  'client-at-door-with-meal': '50% 30%',
  'cafe-group-lunch': '50% 45%',
  'happy-sacks': '50% 80%',
};
