// The Volunteer Inquiry form, rebuilt from WPForms form #2294 on
// westsidecares.org/volunteer/inquiry/ with the same fields, choices and spam
// question. The page renders this definition and /api/forms/[form] validates
// against it, so the two can't drift apart. See docs/inventory.md, "Forms".

export type Field = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'checkboxes';
  required?: boolean;
  maxLength?: number;
  options?: string[];
  autocomplete?: string;
  hint?: string;
  half?: boolean;
};
export type FormDef = {
  id: string;
  title: string;
  page: string;
  anchor: string;
  submit: string;
  fields: Field[];
  /** A question only a person would answer; accepted answers are compared case-insensitively. */
  check?: { name: string; label: string; accept: RegExp; wrong: { heading: string; text: string } };
};

export const FORMS: Record<string, FormDef> = {
  volunteer: {
    id: 'volunteer',
    title: 'Volunteer Inquiry',
    page: '/volunteer/inquiry/',
    anchor: 'volunteer-form',
    submit: 'Send message',
    fields: [
      { name: 'first_name', label: 'First name', type: 'text', required: true, autocomplete: 'given-name', half: true, maxLength: 80 },
      { name: 'last_name', label: 'Last name', type: 'text', required: true, autocomplete: 'family-name', half: true, maxLength: 80 },
      { name: 'email', label: 'Email Address', type: 'email', required: true, autocomplete: 'email', half: true, maxLength: 200 },
      { name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel', half: true, maxLength: 40 },
      { name: 'reach', label: 'The best way to reach me is:', type: 'checkboxes', options: ['Email', 'Phone'] },
      {
        name: 'interests',
        label: 'I’m interested in the following Westside CARES Volunteer Opportunities (check all that apply):',
        type: 'checkboxes',
        required: true,
        options: [
          'A 4 hour shift once a week in our central office',
          'Front-of-house (direct service) opportunities',
          'Back-of-house (operational support) opportunities',
          'Leadership and governance',
          'Food pantry management and assistance',
          'Seasonal programming assistance',
          'I’m open to help wherever there is greatest need',
        ],
      },
      {
        name: 'availability',
        label: 'I am available to volunteer (check any that applies):',
        type: 'checkboxes',
        required: true,
        options: ['Mondays 9:00am – 1:00pm', 'Tuesdays 9:00am – 1:00pm', 'Wednesdays 9:00am – 1:00pm', 'Thursdays 9:00am – 1:00pm', 'Other (please specify in the message box)'],
      },
      { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 3000 },
    ],
    // The old form showed the Message box only after a Colorado answer and
    // otherwise said "We're not interested in SPAM…" (their words).
    check: {
      name: 'state',
      label: 'To prevent SPAM, please answer the following question: In which state is Westside CARES located?',
      accept: /^\s*(co|colo\.?|colorado)(\s*springs)?(\s*,\s*(co|colorado))?\s*\.?\s*$/i,
      wrong: {
        heading: 'We’re not interested in SPAM.',
        text: 'This form is for those interested in volunteering at Westside CARES. If you’re interested in something else, please contact Westside CARES during service hours. Thanks!',
      },
    },
  },
};
