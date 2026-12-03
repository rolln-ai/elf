// The Contact Us form, rebuilt from the Squarespace form on
// safehouse-denver.org/contact-us with the same four fields. The page renders
// this definition and /api/forms/[form] validates against it.
export type Field = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'checkboxes';
  required?: boolean;
  maxLength?: number;
  options?: string[];
  autocomplete?: string;
  hint?: string;
};
export type FormDef = {
  id: string;
  title: string;
  page: string;
  anchor: string;
  submit: string;
  fields: Field[];
  check?: { name: string; label: string; accept: RegExp; wrong: { heading: string; text: string } };
};

export const FORMS: Record<string, FormDef> = {
  contact: {
    id: 'contact',
    title: 'Contact Us',
    page: '/contact-us/',
    anchor: 'contact-form',
    submit: 'Send',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, autocomplete: 'name', maxLength: 120 },
      { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', maxLength: 200 },
      { name: 'topic', label: 'What are you contacting us for?', type: 'text', required: true, maxLength: 200 },
      { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 4000 },
    ],
  },
};
