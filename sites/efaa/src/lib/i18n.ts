// English <-> Spanish page pairs, for the language switch. The Spanish pages
// are EFAA's own Spanish copy from www.efaa.org (moved under /es/). Pages with
// no published Spanish version link to the Spanish home page.
export type Lang = 'en' | 'es';

const PAIRS: [string, string][] = [
  ['/', '/es/'],
  ['/get-help/', '/es/recibir-ayuda/'],
  ['/get-help/appointments/', '/es/recibir-ayuda/citas-horario-de-atencion/'],
  ['/get-help/food-bank/', '/es/recibir-ayuda/banco-de-comida/'],
  ['/get-help/financial-assistance/', '/es/recibir-ayuda/asistencia-financiera/'],
  ['/get-help/family-housing/', '/es/recibir-ayuda/vivienda-para-familias/'],
  ['/get-help/resources/', '/es/recibir-ayuda/recursos/'],
  ['/donate/', '/es/donar/'],
  ['/volunteer/', '/es/ser-voluntario/'],
  ['/hours-location/', '/es/horario-y-ubicacion/'],
  ['/about/', '/es/acerca-de-efaa/'],
  ['/disclosures-privacy-policy/', '/es/declaraciones-politicas-de-privacidad/'],
  ['/blog/', '/blog/language/espanol/'],
];
const toEs = new Map(PAIRS);
const toEn = new Map(PAIRS.map(([a, b]) => [b, a]));

export function langOf(path: string): Lang {
  return path === '/es/' || path.startsWith('/es/') || path.startsWith('/blog/language/espanol/') ? 'es' : 'en';
}

/** The same page in the other language, or that language's home page. */
export function otherLang(path: string): { href: string; label: string; lang: Lang } {
  if (langOf(path) === 'es') return { href: toEn.get(path) ?? '/', label: 'English', lang: 'en' };
  return { href: toEs.get(path) ?? '/es/', label: 'Español', lang: 'es' };
}

// Interface words. Spanish strings are EFAA's own where their site has them
// ("Recibir Ayuda", "Donar", "Ser Voluntario", "Acerca de EFAA", "Horario y
// Dirección", "Llámenos"); the rest are marked machine-assisted in HANDOFF.md.
export const t = {
  en: {
    skip: 'Skip to content',
    getHelp: 'Get help',
    give: 'Give',
    donate: 'Donate',
    volunteer: 'Volunteer',
    about: 'About',
    blog: 'Blog',
    hours: 'Hours & Location',
    callUs: 'Call us',
    menu: 'Menu',
    close: 'Close',
    news: 'News & Reports',
    newsletter: 'Want to know the latest from EFAA?',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email address',
    subscribe: 'Sign up',
    readStory: 'Read the story',
    readMore: 'Read more',
    follow: 'Follow EFAA',
    legal: 'Disclosures & Privacy Policy',
    employment: 'Employment',
  },
  es: {
    skip: 'Saltar al contenido',
    getHelp: 'Recibir Ayuda',
    give: 'Donar',
    donate: 'Donar',
    volunteer: 'Ser Voluntario',
    about: 'Acerca de EFAA',
    blog: 'Blog',
    hours: 'Horario y Dirección',
    callUs: 'Llámenos',
    menu: 'Menú',
    close: 'Cerrar',
    news: 'Noticias e informes',
    newsletter: 'Reciba las noticias de EFAA',
    firstName: 'Nombre',
    lastName: 'Apellido',
    email: 'Correo electrónico',
    subscribe: 'Suscribirse',
    readStory: 'Lea la historia',
    readMore: 'Leer más',
    follow: 'Siga a EFAA',
    legal: 'Declaraciones & Políticas de Privacidad',
    employment: 'Empleo',
  },
} as const;

export const navFor = (lang: Lang) =>
  lang === 'es'
    ? [
        { href: '/es/recibir-ayuda/', label: t.es.getHelp },
        { href: '/es/donar/', label: t.es.give },
        { href: '/es/ser-voluntario/', label: t.es.volunteer },
        { href: '/es/acerca-de-efaa/', label: t.es.about },
        { href: '/blog/language/espanol/', label: t.es.blog },
      ]
    : [
        { href: '/get-help/', label: t.en.getHelp },
        { href: '/donate/', label: t.en.give },
        { href: '/volunteer/', label: t.en.volunteer },
        { href: '/about/', label: t.en.about },
        { href: '/blog/', label: t.en.blog },
      ];
