// Double the Donation's employer-match search, with EFAA's own public plugin
// key from www.efaa.org (/donate/employer-matching/). Loaded only on that page
// and /donate/funds/, under their own CSP (vercel.json).
(function () {
  'use strict';
  if (!document.getElementById('dd-container')) return;
  window.DDCONF = { API_KEY: 'ZkJVWRDBUV5PgiVF' };
  var s = document.createElement('script');
  s.src = 'https://doublethedonation.com/api/js/ddplugin.js';
  s.async = true;
  document.head.appendChild(s);
})();
