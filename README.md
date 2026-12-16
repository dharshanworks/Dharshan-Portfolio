# Dharshan Portfolio

Cloud in Motion is Dharshan R’s personal portfolio. The opening scene puts a cloud, compute, storage and container nodes on a miniature network. The rest of the site follows software from a commit through deployment, then shows how those ideas apply to three engineering projects.

## Local setup

Use Node.js 24.x and npm. Install the exact dependency tree from the lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No credentials, API keys, cloud access or database are required.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js in development |
| `npm run lint` | Run ESLint, including React and Next.js rules |
| `npm run typecheck` | Generate route types and check strict TypeScript |
| `npm run test` | Run Vitest and React Testing Library once |
| `npm run build` | Generate the production application |
| `npm run start` | Serve the last production build |
| `npm run test:e2e` | Launch a temporary production server on port 3140 and run Playwright |

Run the build before the browser suite. On Windows the configuration uses installed Google Chrome. On Linux and macOS install Chromium with `npx playwright install --with-deps chromium`. The graphics tests use software WebGL in headless Chrome. Use a physical device to assess GPU performance.

## Architecture and design

The Next.js App Router prerenders the homepage, gallery, case studies and HTML résumé. Geist Sans carries the editorial headings and Geist Mono labels diagrams. Tailwind CSS and custom properties in `src/app/globals.css` handle light, navy and reduced-motion presentations. The theme preference stays in browser storage. No analytics or submission service is installed.

- `src/app` contains the layouts, routes, error page, favicon, robots and sitemap. The project slug route generates static paths from the project records.
- `src/components` contains shared navigation, gallery, stage selector, project diagrams and interaction code. Server Components handle content, with client boundaries for state, browser APIs and motion.
- `src/components/three/model.ts` builds the geometry. Static surfaces are merged by finish. Instances share geometry for packets and floating nodes. The scene uses an orthographic camera, local studio lighting and soft projected shadows.
- `Viewer.tsx` separates the accessible description and still image from the dynamic React Three Fiber renderer. On screens up to 740 CSS pixels, select **View in 3D** to load it. A reduced-motion preference or missing WebGL 2 keeps the still. The scene unmounts offscreen and when the document is hidden. The renderer caps pixel density and reduces geometric detail on small canvases.
- `Scene.tsx` uses frame callbacks to update the camera, assembly and network paths. Previous and next controls change the angle. Pause stops continuous drawing. Motion for React controls the mobile menu. GSAP ScrollTrigger loads near the workflow, with manual buttons available throughout. CSS handles type entrances, image masks and hover transitions.
- `public/images` contains three WebP renders of the procedural models and a social preview captured from the site. The AgentShield panels use the original [visual review sheet](https://github.com/dharshanworks/AgentShield-Techthon-2026/blob/main/frontend/visual-review/assurance.jpg). The other diagrams and walkthroughs are illustrative.

## Content maintenance

Edit the typed records in `src/config`.

1. Update the profile, public links, achievements and navigation labels in `portfolio.ts`. Add a verified professional address to `profile.email` to enable the email and copy controls. No email was supplied.
2. The résumé is currently an HTML summary. To enable PDF preview and download, add an approved, privacy-reviewed file at `public/documents/resume.pdf` and set `profile.pdf` to `/documents/resume.pdf`. Everything under `public` is public. No PDF or portrait was supplied.
3. Update technology groups in `skills.ts`. Each entry pairs a name with an icon.
4. Change the title, source link, project narrative, ordered steps, directed service paths and stack in `projects.ts`. Use a unique slug. For a new project, also extend the visual choice in `Gallery.tsx`, the walkthrough in `Trace.tsx` if applicable, and test expectations. Add matching stills when changing the 3D models.
5. Preserve the distinction between project scope and personal work. Review the source documentation for [AgentShield](https://github.com/dharshanworks/AgentShield-Techthon-2026), [CloudCart](https://github.com/dharshanworks/E-commerce-Cloud-Application) and [AI KnowledgeOps](https://github.com/dharshanworks/AI-KnowledgeOps-Platform) before changing architecture claims. AgentShield links to staging and may require authorization.

## Verification and CI

Run lint, typecheck, unit tests, build and browser tests in that order. Browser tests cover all six requested widths from 360 to 1920 pixels, keyboard and mobile navigation, light and dark themes, page errors, the project links, résumé availability, reduced motion, WebGL fallback and controls. The homepage has automated axe checks. These checks supplement manual keyboard, visual and screen reader review.

GitHub Actions runs `.github/workflows/ci.yml` on pull requests to main and pushes to main. It uses Node 24, caches npm downloads, installs with `npm ci`, runs the quality checks, builds and tests in Chromium. Vercel’s GitHub integration handles deployments independently. Review checks before merging.

## Publish after owner approval

Creating a remote, pushing code and importing it into Vercel can share files or publish the site. The following steps are for the authorized owner.

1. Create an empty **Dharshan-Portfolio** repository under **dharshanworks** on GitHub. Choose the intended visibility and leave the repository uninitialized. For an existing repository, inspect its history and remotes before connecting. Never force-push over existing history.
2. In this folder, inspect `git status` and `git log -1`. For a fresh uncommitted copy, run `git init -b main`, review the files, then run `git add .` and `git commit -m "Build Cloud in Motion portfolio"`. Skip those setup commands for the committed workspace.
3. Authenticate with GitHub and connect the empty remote. If origin already points to the correct repository, skip the add command.

```sh
git remote -v
git remote add origin https://github.com/dharshanworks/Dharshan-Portfolio.git
git push -u origin main
```

4. In [Vercel](https://vercel.com/new), select **Add New → Project**, choose the GitHub repository, confirm the Next.js preset, root directory, Node 24.x and production branch `main`. Use the default framework commands and output directory. Check Hobby eligibility and usage limits. No paid add-on or custom domain is needed.
5. Deploy and open the assigned HTTPS URL. Under **Settings → Domains**, check whether `dharshanworks.vercel.app` is available before using it. The suggested name is unconfirmed.
6. Under **Settings → Environment Variables**, set `SITE_URL` for Production to the confirmed HTTPS origin, with no path. Redeploy. It is optional for local development. Until configured, canonical links, absolute sharing image URLs and sitemap entries are omitted. Keep preview URLs out of production metadata.
7. Check the homepage, each project URL, `/resume`, mobile navigation, the external links, the social image at `/images/social.jpg`, `/robots.txt`, `/sitemap.xml` and a missing URL. Inspect page source to confirm canonical URLs and Open Graph values. Recheck Lighthouse against the actual deployment.
8. For changes, create a branch with `git switch -c update-content`, commit reviewed changes, run `git push -u origin update-content` and open a pull request. Inspect its Vercel preview and CI results. Merging to main triggers a production deployment.
9. If a deployment fails before promotion, verify the last good version is still served. For a bad live release, use **Deployments** to select the previous working production deployment and choose **Instant Rollback** where available. Verify the live URL, revert the offending change in Git using a pull request and promote the corrected deployment when ready. Check whether automatic promotion needs to be resumed after rollback.

See [Vercel’s GitHub integration guide](https://vercel.com/docs/git/vercel-for-github), [Node.js runtime versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) and [rollback documentation](https://vercel.com/docs/instant-rollback).

## Known limitations

Third-party links and staging availability can change. No live infrastructure data is fetched. Automated browser coverage uses Chromium, with simulated viewports and software WebGL. Performance varies with hardware, network and GPU support. See [the verification report](VERIFICATION.md) for local measurements and deployment status.
