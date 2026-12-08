// Full Circle's forms, rebuilt from the live fullcircleleadville.org markup
// (captured Dec 8, 2026; see docs/forms-inventory.md).
//
// Three are Salesforce Web-to-Lead forms. They keep Full Circle's exact
// Salesforce org id, record types, lead sources, and field ids, and post
// straight to Salesforce, so they work the same on any host. On the demo they
// are switched off (FORMS_LIVE unset) so test entries never reach Full
// Circle's Salesforce.
//
// Two were Squarespace forms (newsletter sign-up and General Interest). A
// static host can't receive those, so they post to this site's own
// /api/forms/<id>, which emails Full Circle (see src/pages/api/forms/[form].ts).

export type Field = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox';
  required?: boolean;
  maxLength?: number;
  options?: { value: string; label: string }[];
  autocomplete?: string;
  rows?: number;
  half?: boolean;
};
export type Group = { legend?: string; checks?: boolean; fields: Field[] };
export type FormDef = {
  id: string;
  title: string;
  kind: 'salesforce' | 'email';
  page: string;
  submit: string;
  hidden?: Record<string, string>;
  groups: Group[];
};

const SALESFORCE = 'https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8';
export const salesforceAction = SALESFORCE;
const OID = '00D3i000000EuAV';

const opts = (...v: string[]) => v.map((x) => ({ value: x, label: x }));
const none = { value: '', label: '--None--' };
const gender = (label = 'Gender'): Field => ({ name: '00N3i00000DprPD', label, type: 'select', options: [none, ...opts('Male', 'Female', 'Non-Binary', 'Prefer Not to Say')] });
const pronoun = (label = 'Pronoun Choice'): Field => ({ name: '00N3i00000DprPF', label, type: 'select', options: [none, ...opts('She / Her / Hers', 'He / Him / His', 'They / Them / Theirs')] });
const cb = (name: string, label: string): Field => ({ name, label, type: 'checkbox' });
// The same "areas" checkboxes on both Family Resource Center forms (labels differ by one word).
const areas = (mental: string): Field[] => [
  cb('00N3i00000DprOo', 'Adult Education/GED'),
  cb('00N3i00000DprPC', 'Workforce/Employment'),
  cb('00N3i00000DprOx', 'Medical Care'),
  cb('00N3i00000DprP6', 'Prenatal Resources'),
  cb('00N3i00000DprOy', mental),
  cb('00N3i00000DprP9', 'Substance Use Treatment Resources'),
  cb('00N3i00000DprP4', 'Parenting Education'),
  cb('00N3i00000DprOq', 'Childcare Resources'),
  cb('00N3i00000DprOp', 'After-School Opportunities'),
  cb('00N3i00000DprOt', 'Food Resources/Support'),
  cb('00N3i00000DprOz', 'Support with Nutrition and Exercise'),
  cb('00N3i00000DprPB', 'Utility/Rent Assistance'),
  cb('00N3i00000DprOv', 'Housing Resources/Support'),
  cb('00N3i00000Dq6pL', 'Homelessness Support'),
  cb('00N3i00000DprPA', 'Transportation Support'),
  cb('00N3i00000DprOw', 'Immigration Resources/Support'),
  cb('00N3i00000DprP3', 'Other'),
];

export const FORMS: Record<string, FormDef> = {
  // /family-resource-center
  'self-referral': {
    id: 'self-referral',
    title: 'Self Referral Form',
    kind: 'salesforce',
    page: '/family-resource-center',
    submit: 'Submit',
    hidden: { oid: OID, retURL: '/thankyoupage', lead_source: 'Web', recordType: '0123i000000h3Ef', '00N3i000003GxDD': 'Personal', company: 'ignore', '00N3i000003GxDE': 'Mobile' },
    groups: [
      {
        legend: 'Self Referral Information',
        fields: [
          { name: 'first_name', label: 'First Name', type: 'text', maxLength: 40, autocomplete: 'given-name', half: true },
          { name: 'last_name', label: 'Last Name', type: 'text', maxLength: 80, autocomplete: 'family-name', half: true },
          { name: 'email', label: 'Email', type: 'email', maxLength: 80, autocomplete: 'email', half: true },
          { name: 'mobile', label: 'Phone', type: 'tel', maxLength: 40, autocomplete: 'tel', half: true },
          cb('00N3i00000DprP1', 'May we text this phone number?'),
          cb('00N3i00000DprP0', 'May we leave a voicemail with information regarding the Family Resource Center?'),
          { ...gender(), half: true },
          { ...pronoun(), half: true },
          { name: '00N3i00000DWnIP', label: 'Race', type: 'select', half: true, options: [none, ...opts('Hispanic/Latino', 'White', 'Black', 'Asian', 'Indigenous/Native American', 'Multiple Races')] },
          { name: '00N3i00000DWnIo', label: 'Hispanic / Latino / Chicano', type: 'select', half: true, options: [none, ...opts('Yes', 'No', 'Unsure')] },
        ],
      },
      { legend: 'What areas are you most interested in addressing with Family Support services?', checks: true, fields: areas('Mental Health Resources') },
      {
        fields: [
          { name: '00N3i00000DprP2', label: 'Description of Other', type: 'text', maxLength: 255 },
          { name: '00N3i00000DprOu', label: 'How did you hear about Full Circle’s Family Resource Center/Family Support Services?', type: 'textarea', rows: 3 },
          { name: '00N3i00000DprP7', label: 'Please provide a brief description of what you’re hoping to work on with a Family Support Specialist.', type: 'textarea', rows: 3 },
          { name: '00N3i00000DprP8', label: 'Should we be aware of any specific service preferences (i.e. male/female worker, time of day) and/or special accommodations (i.e. wheelchair access) required in order to support you or your family?', type: 'textarea', rows: 3 },
        ],
      },
    ],
  },
  // /for-frc-partner-agencies
  'partner-referral': {
    id: 'partner-referral',
    title: 'Partner Agency Staff Referral Form',
    kind: 'salesforce',
    page: '/for-frc-partner-agencies',
    submit: 'Submit',
    hidden: { oid: OID, retURL: '/thankyoupage', lead_source: 'Partner Referral', recordType: '0123i000000h3Ef', '00N3i000003GxDD': 'Personal', '00N3i000003GxDE': 'Mobile' },
    groups: [
      {
        legend: 'Referring Party Information',
        fields: [
          { name: 'company', label: 'Referring Agency', type: 'text', maxLength: 40, autocomplete: 'organization' },
          { name: '00N3i00000DprPt', label: 'Referrer’s Name', type: 'text', maxLength: 120, autocomplete: 'name' },
          { name: '00N3i00000DprPy', label: 'Referrer’s Email', type: 'email', maxLength: 80, autocomplete: 'email', half: true },
          { name: '00N3i00000DprQ3', label: 'Referrer’s Phone', type: 'tel', maxLength: 40, autocomplete: 'tel', half: true },
        ],
      },
      {
        legend: 'Client Referral Information',
        fields: [
          { name: 'first_name', label: 'Client’s First Name', type: 'text', maxLength: 40, autocomplete: 'off', half: true },
          { name: 'last_name', label: 'Client’s Last Name', type: 'text', maxLength: 80, autocomplete: 'off', half: true },
          { name: 'email', label: 'Client’s Email', type: 'email', maxLength: 80, autocomplete: 'off', half: true },
          { name: 'mobile', label: 'Client’s Phone', type: 'tel', maxLength: 40, autocomplete: 'off', half: true },
          cb('00N3i00000DprP1', 'Ok to Text this phone number'),
          { name: '00N3i00000DprP5', label: 'Client’s Preferred Language', type: 'select', options: opts('English', 'Spanish') },
          { ...gender('Client’s Gender'), half: true },
          { ...pronoun('Client’s Pronoun Choice'), half: true },
          cb('00N3i00000DprOr', 'Has the referred individual/family confirmed that they would like to be contacted by a Full Circle Family Support Specialist?'),
        ],
      },
      { legend: 'Why are you referring this person for Family Support services?', checks: true, fields: areas('Mental Healthcare Resources') },
      {
        fields: [
          { name: '00N3i00000DprP2', label: 'Description of Other', type: 'text', maxLength: 255 },
          { name: '00N3i00000DprOs', label: 'Please provide a brief description of the client’s experiences in conjunction with what you noted above.', type: 'textarea', rows: 3 },
          { name: '00N3i00000DprP8', label: 'Should we be aware of any specific service preferences (i.e. male/female worker, time of day) and/or special accommodations (i.e. wheelchair access) required in order to support this individual/family?', type: 'textarea', rows: 3 },
        ],
      },
    ],
  },
  // /mentor-match
  'mentor-application': {
    id: 'mentor-application',
    title: 'Become a Mentor',
    kind: 'salesforce',
    page: '/mentor-match',
    submit: 'Submit',
    hidden: { oid: OID, retURL: '/thankyoupage', lead_source: 'Web', recordType: '0123i000000Ysfh', '00N3i000003GxDD': 'Personal', company: 'ignore' },
    groups: [
      {
        legend: 'About you',
        fields: [
          { name: 'first_name', label: 'First Name', type: 'text', maxLength: 40, autocomplete: 'given-name', half: true },
          { name: 'last_name', label: 'Last Name', type: 'text', maxLength: 80, autocomplete: 'family-name', half: true },
          { ...gender(), half: true },
          { ...pronoun(), half: true },
          { name: 'email', label: 'Email', type: 'email', maxLength: 80, autocomplete: 'email' },
          { name: 'phone', label: 'Home Phone', type: 'tel', maxLength: 40, autocomplete: 'tel', half: true },
          { name: 'mobile', label: 'Mobile', type: 'tel', maxLength: 40, autocomplete: 'tel', half: true },
          { name: 'street', label: 'Street', type: 'textarea', rows: 2, autocomplete: 'street-address' },
          { name: 'city', label: 'City', type: 'text', maxLength: 40, autocomplete: 'address-level2', half: true },
          { name: 'state', label: 'State/Province', type: 'text', maxLength: 20, autocomplete: 'address-level1', half: true },
          { name: 'zip', label: 'Zip', type: 'text', maxLength: 20, autocomplete: 'postal-code', half: true },
          { name: 'country', label: 'Country', type: 'text', maxLength: 40, autocomplete: 'country-name', half: true },
        ],
      },
      {
        legend: 'The mentor program',
        fields: [
          { name: 'description', label: 'Can you tell us briefly what interests you about the Mentor program?', type: 'textarea', rows: 3 },
          { name: '00N3i00000DpyRf', label: 'Have you been arrested for a DUI/DWAI in the past year?', type: 'select', options: opts('No', 'Yes') },
          { name: '00N3i00000DpyRp', label: 'Have you been convicted for 2 DUI/DWAIs in the past three years?', type: 'select', options: opts('No', 'Yes') },
          { name: '00N3i00000DpyRu', label: 'Do you have any felony convictions involving child neglect, abuse, or molestation?', type: 'select', options: opts('No', 'Yes') },
          { name: '00N3i00000DpyRz', label: 'How did you hear about the Full Circle Mentor Program?', type: 'textarea', rows: 2, maxLength: 255 },
          {
            name: '00N3i00000DpyS4',
            label: 'Which best describes you?',
            type: 'select',
            options: [
              { value: 'Would like to begin the process', label: 'I am interested in becoming a Full Circle mentor and would like to begin the process' },
              { value: 'Would like more information', label: 'I would only like more information on Full Circle’s mentoring program sent to me for now' },
            ],
          },
          { name: '00N3i00000DpyS9', label: 'If you selected to begin the process now, let us know why you would like to become a Mentor with Full Circle', type: 'textarea', rows: 5, maxLength: 2000 },
          { name: '00N3i00000DpySE', label: 'Questions or Comments?', type: 'textarea', rows: 5, maxLength: 2000 },
        ],
      },
    ],
  },
  // The "Subscribe to Our Newsletter" block on /immigrant-services (Squarespace).
  newsletter: {
    id: 'newsletter',
    title: 'Subscribe to Our Newsletter',
    kind: 'email',
    page: '/immigrant-services',
    submit: 'Sign Up',
    groups: [{ fields: [{ name: 'email', label: 'Email Address', type: 'email', required: true, maxLength: 120, autocomplete: 'email' }] }],
  },
  // The General Interest form on /jointhecommunity (Squarespace).
  'general-interest': {
    id: 'general-interest',
    title: 'General Interest',
    kind: 'email',
    page: '/jointhecommunity',
    submit: 'Submit',
    groups: [
      {
        legend: 'Name',
        fields: [
          { name: 'first_name', label: 'First Name', type: 'text', required: true, maxLength: 80, autocomplete: 'given-name', half: true },
          { name: 'last_name', label: 'Last Name', type: 'text', required: true, maxLength: 80, autocomplete: 'family-name', half: true },
        ],
      },
      {
        fields: [
          { name: 'email', label: 'Email', type: 'email', required: true, maxLength: 120, autocomplete: 'email' },
        ],
      },
    ],
  },
};

export const allFields = (def: FormDef) => def.groups.flatMap((g) => g.fields);
