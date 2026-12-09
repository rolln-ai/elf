// Dates are written the way the site's own copy writes them: "December 19, 2026".
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const parts = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return { y, m, d }; };
export const longDate = (iso: string) => { const { y, m, d } = parts(iso); return `${M[m - 1]} ${d}, ${y}`; };
export const dayDate = (iso: string) => { const { y, m, d } = parts(iso); return `${D[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${M[m - 1]} ${d}`; };
export const monthYear = (iso: string) => { const { y, m } = parts(iso); return `${M[m - 1]} ${y}`; };
