import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  rmSync,
} from "node:fs";
import ts from "typescript";
import {
  profile as p,
  sections,
  projects,
  experience,
  education,
  sport,
  media,
} from "./content.ts";
import { draw } from "./squat.ts";
const read = (file: string) => readFileSync(file, "utf8");
const esc = (v: string) =>
  v
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const title = esc(p.name + " — Software developer in Limerick");
const mark = read("assets/favicon.svg");
const favicon = "data:image/svg+xml," + encodeURIComponent(mark);
const code = ts.transpileModule(
  read("src/squat.ts") + "\n" + read("src/browser.ts") + "\nmount(draw)",
  {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      removeComments: true,
    },
  }
).outputText;
const icon = (d: string) =>
  `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const arrow = icon("M5 19 19 5M6 5H19V18");
const github =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.8 11.8 0 0 0-3.73 23c.6.1.81-.26.81-.57v-2.2c-3.32.72-4.02-1.42-4.02-1.42-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.73.08-.73 1.2.09 1.83 1.23 1.83 1.23 1.06 1.83 2.8 1.3 3.48 1 .1-.77.41-1.3.76-1.6-2.65-.3-5.44-1.32-5.44-5.9 0-1.3.46-2.37 1.23-3.2-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.28 1.22a11.5 11.5 0 0 1 5.98 0c2.28-1.54 3.28-1.22 3.28-1.22.65 1.65.24 2.87.12 3.17.77.83 1.23 1.9 1.23 3.2 0 4.59-2.8 5.59-5.46 5.89.43.37.81 1.1.81 2.22v3.25c0 .31.22.68.82.57A11.8 11.8 0 0 0 12 .5Z"/></svg>';
const linkedin =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M3 1H21Q23 1 23 3V21Q23 23 21 23H3Q1 23 1 21V3Q1 1 3 1ZM4.3 9H7.5V19.6H4.3ZM4 5.8a1.9 1.9 0 1 0 3.8 0 1.9 1.9 0 1 0-3.8 0ZM9.7 9h3.1v1.45C13.3 9.5 14.45 8.7 16 8.7c3.4 0 4 2.2 4 5v5.9h-3.3v-5.2c0-1.3 0-2.85-1.75-2.85s-1.95 1.4-1.95 2.8v5.25H9.7Z"/></svg>';
const mail = icon(
  "M4 4.5H20Q22 4.5 22 6.5V17.5Q22 19.5 20 19.5H4Q2 19.5 2 17.5V6.5Q2 4.5 4 4.5ZM3 6L12 13L21 6"
);
const newTab = 'target="_blank" rel="noopener noreferrer"';
const contact = [
  [p.github, "GitHub", github],
  [p.linkedin, "LinkedIn", linkedin],
  ["mailto:" + p.email, "Email", mail],
]
  .map(
    ([href, label, logo]) =>
      `<a href="${esc(
        href
      )}" ${newTab} aria-label="${label}" title="${label}">${logo}</a>`
  )
  .join("");
const paragraphs = (lines: string[]) =>
  lines.map((line) => `<p>${esc(line)}</p>`).join("");
// Shared coordinates keep each checkpoint on the thread at every viewport size.
const threadX = [46, 78, 20, 66, 42];
const threadPath = `M${threadX[0]} 0
  C20 15 9 23 14 39
  C22 60 101 60 ${threadX[1]} 100
  C68 118 18 123 38 145
  S86 175 ${threadX[2]} 200
  C-7 211 23 231 55 241
  S96 264 ${threadX[3]} 300
  C44 326 2 313 17 345
  S97 370 ${threadX[4]} 400`;
const thread = `<svg class="thread" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">
<path d="${threadPath}" vector-effect="non-scaling-stroke"/>
<path class="travelled" d="${threadPath}" vector-effect="non-scaling-stroke"/>
</svg>`;
const rail = sections
  .map(
    ({ id, label }, i) =>
      `<a style="--checkpoint:${threadX[i]}%;--position:${
        i / (sections.length - 1)
      }" href="#${id}" aria-label="${label}"><span class="destination">${label}</span></a>`
  )
  .join("");
const photo = media.photo;
// Matches the rendered .portrait widths in site.css.
const portraitSizes =
  "(min-width: 901px) min(25vw, 326px), (min-width: 741px) 119px, min(21.3vw, 148px)";
function page(cv?: string, prefix = "") {
  return `<!doctype html>
<html lang="en-IE">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${p.domain}/">
<meta name="theme-color" content="#080f1e">
<meta property="og:type" content="website"><meta property="og:title" content="${title}">
<meta property="og:url" content="${
    p.domain
  }/"><meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${p.domain}/social.png">
<meta property="og:image:alt" content="Dhruv Punj and a gold line drawing of a powerlifter">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${favicon}">
<script>
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", location.href.split("#")[0]);
  addEventListener("pageshow", () => {
    scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(() => { history.scrollRestoration = "auto"; });
  }, { once: true });
}
</script>
<script>try{const mode=localStorage.getItem('appearance');if(['dark','light'].includes(mode))document.documentElement.dataset.theme=mode}catch{}<\/script>
<style>${read("src/site.css")}</style>
<noscript><style>#theme{display:none}</style></noscript>
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">
<a class="logo" href="#top" aria-label="Dhruv Punj, back to top"><svg viewBox="-1 0 48 44" aria-hidden="true"><path d="${
    mark.match(/ d="([^"]+)"/)![1]
  }" stroke="currentColor" fill="none" stroke-width="3.8"/></svg></a>
<nav class="contact" aria-label="Contact">${contact}</nav>
${
  cv
    ? `<a class="cv" href="${esc(
        cv
      )}" ${newTab} aria-label="View CV"><span>View </span>CV ${arrow}</a>`
    : ""
}
<button id="theme" aria-label="Change colour theme">${icon(
    "M18 12A6 6 0 1 1 6 12A6 6 0 1 1 18 12M12 1V3M12 21V23M1 12H3M21 12H23M4 4L5.5 5.5M18.5 18.5L20 20M4 20L5.5 18.5M18.5 5.5L20 4"
  )}${icon("M20.5 14A9 9 0 0 1 10 3.5A9 9 0 1 0 20.5 14Z")}</button>
</div></header>
<nav class="sections" aria-label="Page sections"><div class="rail">${thread}${rail}</div></nav>
<main id="main" class="wrap">
<section class="hero" id="intro">
<div class="identity">
<h1><span class="script">Hey, I’m</span>${esc(p.name)}</h1>
<img class="portrait" src="${prefix}portrait.webp" srcset="${prefix}portrait-480.webp 480w, ${prefix}portrait.webp 910w" sizes="${portraitSizes}" width="910" height="894" alt="" fetchpriority="high">
</div>
<div class="intro-copy">
<p class="lead">${esc(p.intro)}</p>
${paragraphs(p.about)}
</div>
</section>
<section id="education"><h2>Education</h2>
${education
  .map(
    (s) =>
      `<article><div class="entry"><h3>${esc(s.school)}</h3><span>${esc(
        s.dates
      )}</span></div><p>${esc(s.degree)}</p></article>`
  )
  .join("")}
</section>
<section id="experience"><h2>Work experience</h2>
${experience
  .map(
    (job) =>
      `<article><div class="entry"><h3>${esc(job.role)}</h3><span>${esc(
        job.dates
      )}</span></div><p class="company">${esc(job.company)}</p><p>${esc(
        job.description
      )}</p></article>`
  )
  .join("")}
</section>
<section id="projects"><h2>Projects</h2>
${projects
  .map((project) => {
    const name = esc(project.title);
    const heading = project.url
      ? `<a href="${esc(project.url)}" ${newTab}>${name} ${arrow}</a>`
      : name;
    const status = project.status
      ? `<small>${esc(project.status)}</small>`
      : "";
    return `<article class="project"><div><h3>${heading} ${status}</h3><p class="tools">${esc(
      project.tools
    )}</p></div><ul>${project.points
      .map((point) => `<li>${esc(point)}</li>`)
      .join("")}</ul></article>`;
  })
  .join("")}
</section>
<section id="sport"><h2>Beyond work</h2>
${
  photo
    ? `<img src="${esc(prefix + photo.file)}" width="${photo.width}" height="${
        photo.height
      }" loading="lazy" decoding="async" alt="${esc(photo.alt)}">`
    : ""
}
<div class="sport-layout">
<div><h3>${esc(sport.heading)}</h3>${paragraphs(sport.story)}</div>
<div class="bests">
<svg id="athlete" aria-hidden="true" viewBox="0 0 640 560">${draw(0)}</svg>
<h3>Personal bests</h3>
<div id="records" role="group" aria-label="Personal bests">
${sport.records
  .map(
    ({ lift, kg }) =>
      `<div><span>${esc(lift)}</span><strong>${kg} kg</strong></div>`
  )
  .join("")}
</div></div></div>
<div class="favourites">
${sport.favourites.map(({ label, title, aside }) =>
  `<p><strong>${esc(label)}:</strong> <cite>${esc(title)}</cite>. ${esc(aside)}</p>`
).join("")}
</div>
</section>
</main>
<script type="module">${code}<\/script>
</body></html>`;
}
function asset(name: string) {
  if (!/^[a-z0-9_-]+\.(pdf|jpg|webp|avif|png)$/i.test(name))
    throw Error("Use a simple filename in assets.");
  copyFileSync("assets/" + name, "dist/" + name);
}
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
if (media.cv) asset(media.cv);
if (photo) asset(photo.file);
asset("social.png");
asset("portrait.webp");
asset("portrait-480.webp");
writeFileSync("dist/index.html", page(media.cv));
writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\n");
// The draft is available in the private review file only.
if (process.argv.includes("--preview")) {
  const draft = "design/Dhruv-Punj-CV-draft.pdf";
  const cv = media.cv ? "dist/" + media.cv : existsSync(draft) ? draft : undefined;
  const preview = page(cv, "dist/");
  writeFileSync("Preview.html", preview);
}
