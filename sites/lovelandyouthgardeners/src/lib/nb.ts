// Ties the last two words of a short line together with a no-break space, so a
// heading, card title, or lede never ends on one word alone.
export const nb = (t?: string) => (t ? t.replace(/ (\S{1,14})$/, ' $1') : t);
