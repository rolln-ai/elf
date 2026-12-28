// The curtain opens when you arrive. Coming back to the home page from another page here, it's already open.
if (document.referrer.startsWith(new URL('/', document.baseURI).href)) document.documentElement.classList.add('opened');
