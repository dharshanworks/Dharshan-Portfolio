# Local release verification

Tested on 16 December 2026 in the Windows workspace using Node 24.16.0, npm 11.13.0 and a local production build of Next.js 16.5.2.

## Checks

| Check | Observed result |
| --- | --- |
| ESLint and strict TypeScript | Passed |
| Vitest and React Testing Library | 4 passed |
| Production build | Passed, including three statically generated case studies |
| Playwright in headless Chrome | 13 passed |
| Responsive widths | 360, 390, 768, 1024, 1440 and 1920 CSS pixels |
| Homepage axe scan | No violations in the tested WCAG rules in either theme |
| Production dependency audit | npm reported zero known vulnerabilities at check time |
| Route checks | Icon, sharing image, sitemap and robots returned 200. Missing root and project URLs returned 404. |

Reviewed screenshots for the hero, homepage sections, gallery, case studies, résumé, contact, both themes and mobile layouts. Confirmed that a real canvas mounts on desktop and on request on mobile. Verified the source, container and monitoring stages by scrolling in Chrome. Checked the repository documentation and public project destinations during development. The AgentShield staging page and the two challenge links returned HTTP 200. Authenticated actions in external projects were outside this review.

## Lighthouse

Lighthouse 13.8.0, local production homepage, simulated mobile, headless Chrome with software WebGL enabled. The initial mobile page uses the still image. These measurements exclude interaction with the optional 3D viewer.

| Final build run | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Total blocking time | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 68 | 100 | 100 | 100 | 2.4 s | 3330 ms | 0 |
| 2 | 68 | 100 | 100 | 100 | 2.3 s | 2830 ms | 0 |
| 3 | 95 | 100 | 100 | 100 | 2.3 s | 200 ms | 0 |

The performance target of 90 was reached in one of three runs. The slowest run included a long task classified as unattributable by Lighthouse. Its cause was not isolated. Recheck on the deployed domain and a physical phone. These are lab measurements. No real-user or sustained frame-rate data was collected.

## Remaining items

- No résumé PDF, professional email or portrait was supplied. The HTML résumé and verified social profiles are available. Add only approved personal material.
- Chrome logged a Three.js Clock deprecation warning during 3D initialization. No browser console errors or uncaught page exceptions were observed in the passing suite. The npm installation also flagged ESLint 9 as deprecated.
- Browser checks used Chromium. Safari, Firefox, physical devices and full assistive technology testing remain unverified. Automated checks alone cannot establish WCAG conformance.
- GitHub Actions is configured locally and has not run on GitHub. No repository was created externally, no code was pushed and no Vercel deployment was initiated. The production hostname, canonical URLs and live social preview need confirmation after approval. See [deployment instructions](README.md#publish-after-owner-approval).
