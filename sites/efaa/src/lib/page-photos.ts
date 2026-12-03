// Lead photos for inside pages (docs/art-direction.md, section 7). Only real
// EFAA photographs of people; a page with none runs without a photo. ACP_EFAA
// photos have no published names, so their captions say what is happening.
export const PAGE_PHOTOS: Record<string, { photo: string; alt: string; caption: string; position?: string }> = {
  '/get-help/food-bank/': { photo: 'food-bank-shopping', alt: 'A mother and her son choose groceries from the shelves of EFAA’s food bank, a reusable bag on her arm.', caption: 'Shopping at EFAA’s food bank, 1575 Yarmouth Ave. Photo: EFAA.' },
  '/es/recibir-ayuda/banco-de-comida/': { photo: 'food-bank-shopping', alt: 'Una madre y su hijo eligen comida en los estantes del banco de comida de EFAA.', caption: 'En el banco de comida de EFAA, 1575 Yarmouth Ave. Foto: EFAA.' },
  '/get-help/appointments/': { photo: 'resource-navigator', alt: 'A resource navigator at her desk talks with a mother and her son in EFAA’s office.', caption: 'An appointment at EFAA’s office. Photo: EFAA.' },
  '/get-help/': { photo: 'lobby-welcome', alt: 'Two visitors smile and talk with EFAA staff across the front desk.', caption: 'The front desk at EFAA. Photo: EFAA.' },
  '/get-help/family-housing/': { photo: 'swing', alt: 'A girl laughs on a playground swing at an EFAA housing site.', caption: 'At an EFAA housing site. Photo: EFAA.' },
  '/get-help/economic-empowerment/': { photo: 'fhc-graduates-spring-2026', alt: 'The spring 2026 Financial Health Class graduates stand together holding their certificates.', caption: 'Financial Health Class graduates, spring 2026. Photo: EFAA.' },
  '/volunteer/': { photo: 'food-bank-stocking', alt: 'A smiling volunteer carries a box of produce through the EFAA food bank.', caption: 'A volunteer in EFAA’s food bank. Photo: EFAA.' },
  '/volunteer/opportunities/': { photo: 'food-bank-volunteer-boxes', alt: 'A volunteer smiles as he carries boxes off the delivery truck, with a staff member beside him.', caption: 'Unloading a delivery at EFAA’s food bank. Photo: EFAA.' },
  '/hours-location/': { photo: 'staff-outside', alt: 'EFAA staff gather outside the Heyman Family Client Service Center at 1575 Yarmouth Ave.', caption: 'EFAA staff outside 1575 Yarmouth Ave. Photo: EFAA.' },
  '/about/': { photo: 'staff-2026', alt: 'EFAA staff gathered together indoors at their 2026 retreat.', caption: 'EFAA staff, 2026. Photo: EFAA.' },
  '/about/who-we-are/': { photo: 'staff-2026', alt: 'EFAA staff gathered together indoors at their 2026 retreat.', caption: 'EFAA staff, 2026. Photo: EFAA.' },
};
