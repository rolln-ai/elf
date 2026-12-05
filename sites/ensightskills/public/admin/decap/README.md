# Vendored Decap CMS

Decap CMS 3.18.0, copied from the npm tarball (`npm pack decap-cms@3.18.0`,
`package/dist/`) so the admin page loads scripts from this site only and its
Content-Security-Policy can be `script-src 'self'`.

- `decap-cms.js` sha384: `Vu0vdYOBhK+2KywHCtNZ9sCqpzkwx358AT6pCSg8om/clLoDzpWYF41jrtEk/WMM`
  (also pinned as the `integrity` attribute in `src/pages/admin/index.astro`)
- The numbered `*.decap-cms.js` files are chunks the main bundle loads on demand.

To upgrade: `npm pack decap-cms@<version>`, replace every file here with the
new `dist/decap-cms.js`, `dist/*.decap-cms.js` and `dist/*.wasm`, recompute the
hash (`openssl dgst -sha384 -binary decap-cms.js | openssl base64 -A`), and
update `DECAP_VERSION` and `DECAP_SRI` in `src/pages/admin/index.astro`.
