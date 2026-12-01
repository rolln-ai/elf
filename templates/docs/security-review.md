# Security review — {site name}

- Reviewer thread: `Elf Day: {slug} security review`
- Preview URL and repo:
- Reviewed at: (America/Denver)
- Status: open / fixes applied / deferred items noted

## Scope

Auth, CMS, headers and CSP, dependencies, secrets, forms and spam, and admin exposure.

## Findings

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| S1 |  |  |  |  | fixed / deferred (why) |

## Checklist

- [ ] Auth: sessions, cookies, CSRF, resets, OAuth, role checks
- [ ] CMS: admin path, publishing rights, preview tokens, webhooks
- [ ] Headers: CSP, HSTS, frame protection, referrer and permissions policies, `X-Robots-Tag` on demos
- [ ] Dependencies: audited, pinned, no abandoned high-risk packages
- [ ] Secrets: none in git, `.env.example` only, no leaked keys
- [ ] Forms and spam: validation, rate limits, captcha or equivalent, safe errors
- [ ] Admin exposure: authenticated admin, no debug or directory listing, no leaky draft URLs

## Fixes made

## Remaining / deferred
