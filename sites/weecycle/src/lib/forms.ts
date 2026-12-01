// WeeCycle's forms, rebuilt from the live weecycle.org markup (Gravity Forms
// and Bloomerang widgets) with the same fields. See docs/forms-inventory.md.
// The pages render these definitions and /api/forms/[form] validates against
// them, so the two can't drift apart.

export type Field = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'number';
  required?: boolean;
  maxLength?: number;
  options?: string[];
  autocomplete?: string;
  hint?: string;
  value?: string;
  /** Lay out on one row with the next field(s) on wide screens. */
  half?: boolean;
};
export type Group = { legend?: string; hint?: string; fields: Field[]; repeat?: { min: number; max: number; addLabel: string } };
export type FormDef = {
  id: string;
  title: string;
  /** The page (and anchor) the form lives on. */
  page: string;
  anchor: string;
  submit: string;
  groups: Group[];
  /** Send the submitter a copy (the old form promised one). */
  copyToSubmitter?: boolean;
  /** Fields that must never appear in the submitter's copy or the subject. */
  sensitive?: string[];
};

export const US_STATES = [
  'Alabama', 'Alaska', 'American Samoa', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia',
  'Florida', 'Georgia', 'Guam', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Northern Mariana Islands', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Puerto Rico', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'U.S. Virgin Islands', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

const name = (required = true): Field[] => [
  { name: 'first_name', label: 'First', type: 'text', required, autocomplete: 'given-name', half: true },
  { name: 'last_name', label: 'Last', type: 'text', required, autocomplete: 'family-name', half: true },
];
const consent: Group = {
  legend: 'I would like to receive or continue receiving updates from WeeCycle',
  fields: [
    { name: 'consent_email', label: 'by email', type: 'checkbox' },
    { name: 'consent_mail', label: 'by postal mail', type: 'checkbox' },
    { name: 'consent_phone', label: 'by phone', type: 'checkbox' },
  ],
};
const bloomerangAddress = (required: boolean): Field[] => [
  { name: 'country', label: 'Country', type: 'text', value: 'United States', autocomplete: 'country-name' },
  { name: 'street_address', label: 'Address', type: 'textarea', required, autocomplete: 'street-address' },
  { name: 'city', label: 'City', type: 'text', required, autocomplete: 'address-level2', half: true },
  { name: 'state', label: 'State', type: 'select', required, options: US_STATES, autocomplete: 'address-level1', half: true },
  { name: 'province', label: 'Province', type: 'text', half: true },
  { name: 'zip', label: 'ZIP Code', type: 'text', required, maxLength: 10, autocomplete: 'postal-code', half: true },
];

export const FORMS: Record<string, FormDef> = {
  // Gravity Form #4 on weecycle.org/contact/
  contact: {
    id: 'contact',
    title: 'Contact Us',
    page: '/contact/',
    anchor: 'contact-form',
    submit: 'Submit',
    groups: [
      { legend: 'Name', fields: name() },
      {
        fields: [
          { name: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel', half: true },
          { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', half: true },
          { name: 'message', label: 'Message', type: 'textarea', maxLength: 350, hint: '350 characters max' },
        ],
      },
    ],
  },
  // Gravity Form #2 "Baby Gear and Supplies Donation Receipt" on
  // weecycle.org/get-involved/gear-donations/#donation-forms (and the pick-up page)
  receipt: {
    id: 'receipt',
    title: 'Baby Gear and Supplies Donation Receipt',
    page: '/get-involved/gear-donations/',
    anchor: 'donation-forms',
    submit: 'Submit',
    copyToSubmitter: true,
    groups: [
      { legend: 'Name', fields: name() },
      {
        fields: [
          { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', half: true },
          { name: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel', half: true },
        ],
      },
      {
        legend: 'Address',
        fields: [
          { name: 'street_address', label: 'Street Address', type: 'text', required: true, autocomplete: 'address-line1' },
          { name: 'address_line_2', label: 'Address Line 2', type: 'text', autocomplete: 'address-line2' },
          { name: 'city', label: 'City', type: 'text', required: true, autocomplete: 'address-level2', half: true },
          { name: 'state', label: 'State', type: 'select', required: true, options: US_STATES, autocomplete: 'address-level1', half: true },
          { name: 'zip', label: 'ZIP Code', type: 'text', required: true, maxLength: 10, autocomplete: 'postal-code', half: true },
        ],
      },
      {
        legend: 'Your Donation Information',
        hint: 'This receipt will be sent to the email address provided above.',
        fields: [
          { name: 'items', label: 'List of Items Donated', type: 'textarea', required: true },
          { name: 'total_value', label: 'Total Estimated Yard Sale Value', type: 'text', required: true },
        ],
      },
      {
        legend: 'Donated Items',
        hint: 'Use the "+" symbol to add additional items',
        repeat: { min: 3, max: 20, addLabel: '+' },
        fields: [
          { name: 'item_description', label: 'Item Description', type: 'text', half: true },
          { name: 'item_value', label: 'Yard Sale Value', type: 'text', half: true },
        ],
      },
    ],
  },
  // Bloomerang interaction form on weecycle.org/get-involved/gear-donations/car-seat-donations/
  'car-seat': {
    id: 'car-seat',
    title: 'Car Seat Donations',
    page: '/get-involved/gear-donations/car-seat-donations/',
    anchor: 'car-seat-form',
    submit: 'Submit',
    copyToSubmitter: true,
    groups: [
      {
        legend: 'Contact Information',
        fields: [
          { name: 'first_name', label: 'First Name', type: 'text', required: true, autocomplete: 'given-name', half: true },
          { name: 'last_name', label: 'Last Name', type: 'text', required: true, autocomplete: 'family-name', half: true },
          { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', half: true },
          { name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel', half: true },
          ...bloomerangAddress(false),
          { name: 'postal_code', label: 'Postal Code', type: 'text', half: true },
          { name: 'accident', label: 'Has this car seat ever been in an accident?', type: 'select', options: ['No', 'Yes', 'Unsure'] },
          { name: 'comment', label: 'Comments', type: 'textarea' },
        ],
      },
      consent,
    ],
  },
  // Bloomerang interaction form on weecycle.org/get-involved/ezcp-tax-credit-form/
  'tax-credit': {
    id: 'tax-credit',
    title: 'EZCP Tax Credit Form',
    page: '/get-involved/ezcp-tax-credit-form/',
    anchor: 'tax-credit-form',
    submit: 'Submit',
    sensitive: ['ssn_last4'],
    groups: [
      {
        legend: 'Donor Information',
        fields: [
          { name: 'first_name', label: 'First Name', type: 'text', required: true, autocomplete: 'given-name', half: true },
          { name: 'last_name', label: 'Last Name', type: 'text', required: true, autocomplete: 'family-name', half: true },
          { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', half: true },
          { name: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel', half: true },
          ...bloomerangAddress(true),
          { name: 'ssn_last4', label: 'Last 4 of SSN/FEIN', type: 'text', required: true, maxLength: 4, autocomplete: 'off' },
          { name: 'comment', label: 'Comments', type: 'textarea' },
        ],
      },
      consent,
    ],
  },
  // Bloomerang email registration widget ("Get the Latest News") in the
  // weecycle.org footer
  newsletter: {
    id: 'newsletter',
    title: 'Get the Latest News',
    page: '/',
    anchor: 'newsletter',
    submit: 'Sign up',
    groups: [
      {
        fields: [
          { name: 'first_name', label: 'First Name', type: 'text', required: true, autocomplete: 'given-name', half: true },
          { name: 'last_name', label: 'Last Name', type: 'text', required: true, autocomplete: 'family-name', half: true },
          { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
        ],
      },
    ],
  },
};

export const allFields = (f: FormDef) => f.groups.flatMap((g) => g.fields.map((x) => ({ ...x, repeat: g.repeat })));
