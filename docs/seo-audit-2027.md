# KBI SEO implementation audit — 1 January 2027

## Release state

**Prepared on existing PR #5; not merged or deployed to production.** The release gate is blocked by the existing dependency security audit and the Arabic direction expectation in the existing browser suite. Do not interpret successful compilation, an accepted indexing request, or an HTTP 200 as proof of indexing or ranking improvement.

- Repository: https://github.com/mohamed-ALtyeb7/KBI
- Existing PR: https://github.com/mohamed-ALtyeb7/KBI/pull/5
- Branch: `seo/priority-metadata-2027`; base `01352a221024a2f08165448c3fe0fae53607974f`.
- Original PR head: `d8587d3936597bef0b032fc54ba2d6f4d434761b`. Its Vercel and CodeRabbit statuses were successful before these changes.
- PR #4 is merged; existing PNG favicon declarations are retained. Live 180×180 and 32×32 PNGs both return 200/image/png. The high-resolution icon is a square KBI brand mark. `/favicon.ico` is absent (404), but is not the declared favicon.
- Live baseline deployment identifier observed in HTML: `dpl_3yvKDPBoR9cCmZCQHMxrAvHueW2V`. Historical deployments are not assumed current.
- Work is isolated in `C:/Users/User/Documents/ChatGPT/KBI-seo-2027`; unrelated changes in the original `ziina-pay` worktree were not touched.

## Task status

| Plan | Status | Evidence / remaining limitation |
| --- | --- | --- |
| 0. Establish state | Verified complete | Fetched main and PR branch; checked PR #4/#5; inspected local instructions, installed Next.js documentation, npm lockfile, routes, proxy and shared components. `npm ci --no-audit --no-fund` succeeded without dependency changes. |
| 1. Service metadata | Implemented, local verification complete | 15 actual slugs × English/Arabic. Single bilingual search-metadata map includes all five original PR priorities. Clear repair/install and PC repair/upgrade intent. Existing visible service data stays intact. |
| 2. Public pages | Partial | Centralized complete social metadata for home, services, about, contact, corporate, book, track and English legal/account-deletion pages. Genuine translations retain reciprocal alternates. Arabic server HTML still declares English before hydration; language/direction architecture requires separate work. |
| 3. Local SEO | Partial | All 12 existing location routes in both languages audited. Social metadata completed; repeated emirate name removed from Arabic descriptions. No invented offices, coordinates or new location pages. Al Ain is an active area within Abu Dhabi data but has no dedicated existing landing page; Al Dhafra expansion needs confirmation and useful content. |
| 4. Structured data | Partial | Shared exact visible FAQ text with JSON-LD; canonical URLs for all 15 catalog services; consistent organization references; phone/email use existing public contact data; removed implied Abu Dhabi postal location. Corrected language property placement on ServiceChannel. Local JSON parse/provider checks pass. External Schema.org/Rich Results validation remains pending. |
| 5. Canonicals/crawling/links | Implemented, local verification complete | 71 canonical 200 sitemap entries, distinct titles/descriptions, reciprocal alternates, social images. Arabic legacy service redirects and two equivalent share redirects added. Existing sitemap preserved with no fabricated lastmod. Public Arabic navigation/service/location links localized inside existing components. Explicit OAI-SearchBot group preserves all private exclusions. |
| 6. Search Console | Partial | Authorized current Pages and Sitemaps reports read; details below. No new recrawl submission because these changes are not live. Individual exclusion examples and live URL inspection still required. |
| 7. Release verification | Blocked | Build/typecheck/lint and security-route check pass. Five unit tests pass. Existing Chromium suite: six pass, one direction assertion fails. Dependency audit: 15 moderate, 5 high, 1 critical. Missing `functions/` also makes the aggregate check script's final step unavailable. No gates bypassed. |
| 8. Deliverables/measurement | Partial | Before/after URL inventories, tests and this audit prepared. Current 28/90-day performance comparisons and qualified conversion analysis still require GSC/GA4 exports. No ranking or conversion improvement claimed. |

## Implemented behavior

`lib/seo-metadata.ts` supplies canonical, genuine language alternates, localized Open Graph/Twitter metadata and explicit images consistently. The root favicon declaration, CSS, layouts, booking logic, authentication, APIs and database code are unchanged.

`lib/service-search-metadata.ts` holds all 15 bilingual search snippets, keeping visible service descriptions untouched. The priority Apple Watch, gaming console, TV, monitor and computer snippets from PR #5 are preserved. The other service snippets include iPhone, MacBook, tablet/iPad, printer, CCTV, network, IT support, TV installation, gaming PC repair and gaming PC upgrade where those services already exist.

`lib/service-faq.ts` reuses the exact pre-existing visible English/Arabic FAQs for schema. Structured data does not add reviews, ratings, guarantees or addresses. Remaining opening-hours fields in the legacy organization/business schema should be reconciled with owner-controlled hours before making any new hours claim.

`components/localized-link.tsx` only maps public URLs that have actual translations. Legal pages, external links, private routes, query parameters and existing click behavior are preserved. Service/location page links likewise use the selected language. No visible section or new layout was added.

## Intentional indexability

- Home, service, location, corporate, about/contact and booking pages remain indexable.
- Track landing pages remain indexable branded utilities; order-specific/private data is not added to the sitemap.
- Privacy, terms and public account-deletion guidance remain indexable; legal/accessibility utilities were not indiscriminately removed.
- Offline and no-cache example pages retain `noindex` and are absent from the sitemap.
- Existing admin/API/technician/portal/rating robots exclusions remain. Robots is not access control; `/admin` still redirects unauthenticated requests to `/admin/login`.
- Invalid service/location slugs return real 404 responses, in both languages.
- Legacy equivalent routes redirect permanently in one hop; intended redirects should not themselves be indexed.

## Current Search Console observations

Read from the signed-in `sc-domain:kbi.services` property on 1 January 2027:

- Sitemap `https://kbi.services/sitemap.xml`: Success; submitted/read 31 December 2026; 71 discovered URLs.
- Pages report last updated **28 December 2026**: **19 indexed, 59 not indexed**.

| Reason | Count | Intended treatment |
| --- | ---: | --- |
| Page with redirect | 4 | Inspect examples; retain genuine legacy redirects, submit only final canonical URLs. |
| Discovered – currently not indexed | 47 | Review actual content, rendering and internal discovery; do not infer blocking from status alone. |
| Crawled – currently not indexed | 6 | Inspect specific URLs, duplication, canonical selection and page quality before requesting indexing. |
| Not found (404) | 2 | Validation shown as Started; inspect remaining examples. Equivalent share redirects are prepared in this PR. |
| Duplicate, Google chose different canonical | 0 | No current affected examples shown. |

The Pages report and sitemap have different populations; 19/71 is **not** a valid sitemap indexation rate. Native browser access exposed the report text, but reliable interaction with below-fold example rows was unavailable (out-of-bounds hit coordinates; screenshot capture returned a different window). No individual URL inspection or resubmission is claimed for this run.

After approved fixes pass release gates and are live: verify `/corporate`, `/ar/corporate`, `/services/printer-repair`, `/ar/services/printer-repair`, and representative changed service pages with URL Inspection → Test live URL. Request indexing only for the canonical, crawlable, intended pages within quota. Resubmit sitemap only if it is stale or changes. Record the inspection result and request time separately from actual indexing.

## Test evidence and limitations

Evidence files are under `docs/seo-evidence/`; screenshot PNGs and raw logs are retained locally rather than bloating the PR.

| Check | Result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Pass; no lockfile changes. npm reported existing packages with unapproved install scripts; no blanket script approval performed. |
| `npm run typecheck` | Pass. |
| `npm run lint` | Pass. |
| `npm run build` | Pass. Build logs explicitly report missing Firebase public configuration and mock client mode; authenticated/live backend integration is not verified by this build. |
| `npm run security:check` | Pass. |
| `npm run security:audit` | Fail: 21 dependency findings, including 5 high and 1 critical. No forced dependency upgrades or security bypasses. |
| `node --test tests/rating-link.test.mjs tests/location-state.test.mjs` | 5 passed. |
| Existing Chromium E2E suite | 6 passed, 1 failed: `/ar/book` expects `dir=rtl`, existing code explicitly retains `dir=ltr`. Arabic text assertions pass. Offline booking submission test passes; no real order submitted. Its sitemap HTTP sweep uses production absolute URLs; a separate local crawl verifies the modified build. |
| Public live baseline crawl | 71/71 status 200, matching canonicals, no noindex. |
| Modified local crawl + `seo-verify.mjs` | 71/71; unique titles/descriptions, matching social titles/images, reciprocal alternates and resolvable Service provider references. |
| Legacy/invalid routes | Sample 308 redirects and 404s verified in both languages; results in `route-checks.json`. |
| Visual cases | 16 before/after screenshots: 390/1440 widths × light/dark × English/Arabic printer and corporate pages. Visible text and overflow summaries identical; no horizontal overflow. Initial comparison: 9 byte-identical PNGs; animated decoration makes other image hashes vary. This is not a pixel-perfect proof for every site page. |
| Lighthouse/field metrics | Not completed. No performance improvement or regression-free claim. |
| Schema.org/Rich Results | Not completed externally; local structural checks are not rich-result eligibility. |

## Prioritized remaining work

1. **Release blocker:** repair dependency findings on a separate dependency/security branch with compatibility tests; do not run `npm audit fix --force` on this SEO branch. `package.json`/lockfile are unchanged, so the findings are not introduced by SEO.
2. **Release blocker/design decision:** reconcile the existing Arabic direction test with the approved fixed layout. Do not flip global direction or weaken the test merely to merge SEO. Correct server-rendered language semantics with before/after evidence in a separately reviewed change.
3. Restore the missing `functions/` test workspace or correct the stale aggregate test configuration in its owning change; do not claim full `npm run check` succeeded.
4. Validate preview/production parity, external structured-data results and comparable Lighthouse runs after gates are resolved. Inspect current business hours against public settings.
5. Complete GSC exclusion examples and representative live inspections after deployment; compare Google-selected vs user-selected canonical. No automatic repeated indexing requests.
6. Obtain performance exports for equivalent 28-day and 90-day periods with clicks, impressions, CTR, average position, query/page/country dimensions; annotate actual deploy date and seasonality. Group existing queries by Arabic/English and locality without inventing volumes.
7. Reconcile qualified booking events against actual orders only if order IDs/source attribution are available. Historical key events are not order-level attribution proof.
8. Al Ain/Al Dhafra pages, richer unique location content or any visible FAQ/content additions require confirmed service coverage and design/content approval. No mass-generated neighborhood pages.
9. Competitor/keyword volume research remains deferred as requested in the plan. 30K impressions / 900 clicks / 3% CTR are aspirations, not forecasts or guarantees.

## References

- [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) and installed `node_modules/next/dist/docs/` guidance.
- [Schema.org Service](https://schema.org/Service): language availability belongs on a service channel rather than directly on Service.
- [Existing PR #5](https://github.com/mohamed-ALtyeb7/KBI/pull/5).

The generated `url-inventory.md` records the complete before/after metadata for all sitemap pages.

## Final verification addendum

- Preview https://main-h3j53jis2-omar41oa43-3103s-projects.vercel.app is Ready. Authenticated Vercel CLI crawl passed all 71 pages with zero metadata/canonical/hreflang validation errors. Preview protection remained enabled.
- Stable visual comparison: all 16 cases have identical dimensions; 15 have zero pixels differing by more than 10 channel values; one Arabic desktop/light case differs by 0.0205%. Earlier timing-dependent height differences disappeared after waiting for translation/layout stability.
- Live URL Inspection: `/corporate` is on Google, last crawl 14 December 2026 08:31:43, smartphone, crawl/index allowed, successful fetch, declared canonical equals Google-selected inspected URL.
- `/ar/corporate` is not on Google: Crawled – currently not indexed, last crawl 30 November 2026 17:40:04, successful fetch and crawl allowed. The stored record reports temporary sitemap processing error, no referring page and canonical N/A. This is current evidence and supersedes historical indexing claims. Current HTML has a self-canonical; the old inspection snapshot does not prove a present canonical defect.
- Crawled/unindexed examples: gaming-console-repair, tv-installation, ar/corporate, opengraph-image (image resource), share/service/tv-repair, privacy. Keep legal page indexable; redirect equivalent share URL; image resource is not an HTML indexing target.
- 404 examples: share/service/computer-repair and ar/guides/apple-watch-screen-battery-repair. Validation started 14 December 2026. Share fix prepared; guide redirect already exists.
- Redirect examples: ar/services, www HTTPS root and both HTTP host roots. ar/services currently returns canonical 200; remaining host redirects are intentional.
- Discovered examples include about, account-deletion, ar/about, ar/contact and Arabic location pages. CSV download requested; no completeness claim until file is checked.
- Local mobile Lighthouse diagnostic on corporate: score 57, LCP 4.12 seconds, CLS 0, TBT 2.26 seconds. No comparable before run completed; these are local lab diagnostics, not field metrics or evidence of a regression.
- Implementation commit: e45a5e02d0227be00fd3241d4e77e3cf79b2efd9. Vercel build success is verified; CodeRabbit success status was present but its comment says review skipped, so no completed code review is claimed.
