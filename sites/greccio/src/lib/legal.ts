// Legal text, word for word as Greccio publishes it. scripts/copy-check.mjs
// compares every built page against these and against the crawl, and the build
// stops on any change. Edit only when Greccio's own notice changes.
export const LAW = 'Colorado law prohibits discrimination in the following areas based on these protected classes: race, color, disability, sex, sexual orientation (including transgender status), national origin/ ancestry, religion, creed, marital status, familial status (families with children under the age of 18 or a pregnant woman).';
export const NOTICE_HEAD = 'Notice of Right to Effective Communication';
export const NOTICE = 'If you or anyone in your family is a person with disabilities, and you require a specific accommodation in order to fully utilize our programs and services, please contact the Section 504 Coordinator.';
export const COORDINATOR_HEAD = 'Section 504 Coordinator Contact Information';
export const SCREENING = 'A prospective tenant has the right to provide to the landlord a portable tenant screening report. As defined in section 38-12-902 (2.5), Colorado Revised Statutes and if the prospective tenant provided the landlord with a portable tenant screening report. The landlord is prohibited from charging the prospective tenant a rental application fee or charging the prospective tenant a fee for the landlord to address or use the portable tenant screening report.';

// The Habitability Request page, word for word as Greccio publishes it at
// /habitabilityrequest, through item (XVI) and (c). The full list was fetched
// once for the fix round (docs/crawl/habitabilityrequest-full.md). The jump
// from (IV) to (VII), and from (X) to (XIII), is Greccio's own.
export const HABITABILITY = {
  heading: 'Habitability Request Form',
  english: 'Tenant can mail or personally deliver written notice of an uninhabitable condition to the following address: 1015 E Pikes Peak Ave. Ste 110, Colorado Springs, CO 80903, by email at the following email address: Leasing@greccio.org , or through our online tenant portal or platform with the web address of: RentCafe.com .',
  spanish: 'El inquilino puede enviar por correo o entregar personalmente un aviso por escrito de una condición inhabitable a la siguiente dirección: 1015 E Pikes Peak Ave. Ste 110, Colorado Springs, CO 80903, o por correo electrónico a: Leasing@greccio.org , o a través de nuestro portal o plataforma para inquilinos en línea por nuestra página de web: RentCafe.com .',
  listHeading: 'Warranty of Habitability 505 List- 2024 Version',
  intro: 'This is the list of items that can make a property uninhabitable, if a property has any of these problems it triggers repair obligations under the warranty of habitability.',
  a: '(a) There is mold that is associated with dampness, or there is any other condition causing the residential premises to be damp, which condition, if not remedied, would materially interfere with the health or safety of the tenant, excluding the presence of mold that is minor and found on surfaces that can accumulate moisture as part of their proper functioning and intended use;',
  b: '(b) It substantially lacks any of the following characteristics:',
  items: [
    '(I) Functioning appliances that conformed to applicable law at the time of installation and that are maintained in good working order;',
    '(II) Waterproofing and weather protection of roof and exterior walls maintained in good working order, including unbroken windows and doors;',
    '(III) Plumbing or gas facilities that conformed to applicable law in effect at the time of installation and that are maintained in good working order;',
    '(IV) Running water at all times and hot water in an amount necessary for the tenant to perform all ordinary activities related to maintaining cleanliness and health, furnished to appropriate fixtures and connected to a sewage disposal system approved under applicable law;',
    '(VII) Common areas and areas under the control of the landlord that are kept reasonably clean, sanitary, and free from all accumulations of debris, filth, rubbish, and garbage and that have appropriate extermination in response to the infestation of rodents, vermin, pests, or insects;',
    '(VIII) Appropriate extermination in response to the infestation of rodents, vermin, pests, or insects throughout a residential premises, including compliance with all requirements under part 10 of this article 12;',
    '(IX) An adequate number of appropriate exterior receptacles for garbage, waste, and rubbish, in good repair and scheduled to be serviced and emptied at sufficient intervals to ensure containment and proper disposal of all trash, waste, and rubbish;',
    '(X) Floors, stairways, elevators, and railings maintained in good repair;',
    '(XIII) Compliance with applicable standards from the American National Standards Institute, or its successor organization, and all applicable provisions of building, fire, health, and housing codes for the remediation and cleanup of a residential premises following an environmental public health event;',
    '(XV) Compliance with all requirements in section 38–12–803 (RADON); or',
    '(XVI) Compliance with all requirements related to cooling devices established in subsection (7) of this section; or',
  ],
  c: '(c) It is otherwise unfit for human habitation.',
  formNote: 'Does my request fall under one or more of the line items within the Warranty of Habitability 505 list above? If not please contact our Maintenance Office to create a ticket.',
};
