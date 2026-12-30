# Dhruv Punj

A single-page portfolio. TypeScript generates a static page with inline CSS, vector illustrations and a small browser module. No runtime packages, external fonts, analytics or remote API calls are required. The page works directly from disk.

## Run locally

Use Node.js 22.18+ or Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [the local server](http://127.0.0.1:3000). Set PORT to use another port. The server serves only the built files. Rebuild and refresh after edits. Restart the server when adding files.

For a server-free preview, open `dist/index.html` after building. `npm run preview` creates `Preview.html`. If no public CV is configured, the preview links to a local draft only when one exists. Keep that review file private. The draft is excluded from Git and deployment.

## Edit content and visuals

- Edit `src/content.ts` for the introduction, contacts, projects, experience, education, sporting story and personal bests. Keep each project’s four points in order (idea, problem, challenge and solution). Only include public project URLs.
- Change layout and metadata in `src/build.ts`. Adjust colours and spacing in `src/site.css`. The font stack uses the visitor’s installed fonts.
- The system theme applies until a visitor chooses a theme. Clear the appearance key in site storage to follow the system again.
- `src/squat.ts` draws a back squat. The same geometry produces the initial SVG and updates the moving parts on scroll. Reduced motion keeps the standing pose. The squat follows scrolling through Beyond Work. All three personal bests stay visible. Each weight highlights only on hover.
- Edit `assets/favicon.svg` for the DP mark. The scroll progress thread on the left uses the ordered section links from `src/content.ts`. Replace `assets/social.png` with a 1200 × 630 PNG to change the link preview.

## CV and photography

Replace `assets/portrait.webp` with a metadata-free portrait to change the circular image beside the name. Export a 480 px wide copy as `assets/portrait-480.webp` for phones. Update the dimensions in `src/build.ts` if needed.

Copy only the approved, public PDF into `assets/`. Set the cv field of media in `src/content.ts` to its filename. To add a Beyond Work photograph, export an approved copy without location data, optimise it as WebP or AVIF, then give its filename, alt text and actual pixel dimensions. Omit either field to hide that element.

```ts
export const media = {
  cv: 'Dhruv-Punj-CV.pdf',
  photo: {
    file: 'squat.webp',
    alt: 'Dhruv performing a barbell back squat',
    width: 1440,
    height: 960
  }
}
```

Keep originals and all application materials outside the project. Files under assets are source files for public use. Review the content of dist before publishing.

## Check and build

```sh
npm run lint
npm test
npm run build
```

Tests include a build with strict TypeScript checks, a deployment file audit, navigation checks, SVG geometry comparisons and simulated controls. For a visual check, try 390, 768 and 1440 px widths. Test keyboard focus, both themes, scroll direction, reduced motion, link destinations and the CV link. Run Lighthouse against a served build for measured results.

## Deployment

Import the project into Vercel as a static site using Node.js 24. The included vercel.json selects the build command and dist output. Keep private review files out of uploads. A static host can also serve the contents of dist directly.

Once the domain is registered, add dhruvpunj.me to the Vercel project, follow the DNS records shown in the dashboard and verify HTTPS. Redirect www to the apex domain. Update profile.domain before building if using another domain.
