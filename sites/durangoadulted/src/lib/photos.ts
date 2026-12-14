// The Durango Adult Education Center's own photos, straight from docs/photos
// (docs/photos.md says where each came from). Astro serves each as AVIF and
// WebP at several sizes. A photo can only be used if it has a description
// here. Nobody is named in a description: the stories name people in their
// own words. The stock photos, the unverified one, and the old banners have
// no description, so they cannot be used.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../../docs/photos/*.{jpg,jpeg,png}', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.(jpe?g|png)$/, ''), m.default]),
);

export const alts: Record<string, string> = {
  'graduate-in-cap-with-tutor': 'A graduate in a royal blue cap and gown and her volunteer tutor smile, arm in arm.',
  'tutor-and-student-at-laptop': 'A student smiles as a tutor points to his laptop in class.',
  'graduate-with-durango-silverton-train': 'A student stands in front of a Durango & Silverton steam locomotive, snowy mountains behind her.',
  'esl-students-outdoors-cheering': 'English students and teachers cheer under a pavilion in the green valley.',
  'graduates-2024-blue-gowns-line': 'Eleven graduates in royal blue caps and gowns stand in a line down a hallway.',
  'new-citizens-with-certificates': 'New U.S. citizens and their supporters on brick steps, holding certificates, small flags, and roses.',
  'staff-team-2025-outdoors': 'The staff team, about eighteen people, standing and kneeling outdoors in front of trees.',
  'esl-classroom-flags-teacher': 'An English class at long tables under a row of woven textiles, the teacher at the whiteboard in a knit hat.',
  'esl-teacher-at-table-with-students': 'A teacher at the end of a table of English students with their workbooks open.',
  'esl-class-group-whiteboard': 'An English class in winter coats and hats poses together at the whiteboard, smiling.',
  'esl-class-at-table': 'An English class gathered around a table.',
  'esl-students-writing-at-table': 'Two English students write at a table, a world map on the wall behind them.',
  'esl-student-at-laptop': 'A smiling student at a laptop in class.',
  'tutor-helping-student': 'A tutor works with a student at a table.',
  'volunteer-tutor-and-student-library': 'A volunteer tutor and a smiling student work through a worksheet at a library table.',
  'volunteer-tutor-with-ged-student': 'A volunteer tutor and a GED student sit side by side.',
  'math-teacher-in-classroom': 'A math teacher explains a problem at a laptop, a world map and plants behind him.',
  'math-class-wide': 'A math class at work around the room.',
  'student-working-math': 'A student in a pink hoodie works a math problem.',
  'hse-science-class': 'A high school equivalency science class around a table.',
  'teacher-with-students-2020': 'A teacher with students at a table.',
  'student-with-workbook': 'A student smiles over a GED workbook.',
  'graduation-ceremony-speaker-2018': 'A graduation ceremony: a speaker at the podium, and a row of graduates in navy gowns with bouquets and children beside them.',
  'graduate-trevor-diploma': 'A graduate in a blue cap and gown holds his diploma.',
  'ged-graduate-by-river': 'A young graduate sits on a railing above a river.',
  'ged-graduate-reading': 'A young woman smiles with a book in a reading chair.',
  'graduate-at-farmers-market': 'A graduate at his farm stand at a farmers market.',
  'couple-new-citizens': 'A couple, both new citizens, stand side by side in front of a map.',
  'new-citizen-with-certificate': 'A new citizen holds his certificate in front of a map.',
  'new-citizen-with-passport': 'A new citizen holds up her U.S. passport.',
  'staff-serving-potluck': 'A staff member smiles while serving a potluck in the center’s kitchen.',
  'students-sharing-a-meal': 'Students eat together at a table.',
  'teacher-with-award': 'A retiring math teacher holds an award.',
  'taqueria-food-truck-owners': 'A couple stands in the sun beside their turquoise taquería food truck.',
  'teacher-and-students-in-river': 'Three women laugh as they cross a shallow river, holding hands.',
  'student-family-outdoors': 'A student with her family outdoors, mountains behind them.',
  'student-with-horses': 'A student with two horses.',
  'siblings-and-mom': 'Two students, a brother and a sister, with their mother.',
  'student-father-with-kids': 'A student with his children outdoors.',
  'student-portrait-maddy': 'A portrait of a young woman.',
  'hiker-above-animas-valley': 'A student on a rock outcrop above a green river valley.',
};

// Where the focal point sits, so crops keep faces in frame.
export const focus: Record<string, string> = {
  'graduates-2024-blue-gowns-line': '50% 35%',
  'staff-team-2025-outdoors': '50% 40%',
  'new-citizens-with-certificates': '50% 40%',
  'esl-students-outdoors-cheering': '50% 45%',
};
