import { runInNewContext } from "node:vm";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { draw } from "../src/squat.ts";
import { mount } from "../src/browser.ts";
import { profile, media, projects, sport } from "../src/content.ts";

const html = readFileSync("dist/index.html", "utf8");

test("deployment contains only approved assets and valid anchor links", () => {
  const files = readdirSync("dist");
  assert.deepEqual(
    files.sort(),
    ["index.html", "robots.txt", "social.png", "portrait.webp", "portrait-480.webp", media.cv, media.photo?.file]
      .filter(Boolean)
      .sort()
  );
  assert.doesNotMatch(html, /CV-draft|\/Users\/|design\/|\.docx|\.pages/);
  assert.equal(html.includes("View CV"), !!media.cv);
  assert.ok(html.includes('class="portrait" src="portrait.webp"'));
  assert.ok(html.includes('srcset="portrait-480.webp 480w, portrait.webp 910w"'));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(ids.includes(anchor));
  for (const url of [
    profile.linkedin,
    profile.github,
    "mailto:" + profile.email,
    ...projects.map((p) => p.url).filter(Boolean),
  ])
    assert.ok(html.includes('href="' + url + '"'));
  assert.ok(html.includes('property="og:image"'));
  assert.ok(gzipSync(html).length < 25000);
});

test("projects have four points and outbound links open separately", () => {
  const articles = [...html.matchAll(/<article class="project">([\s\S]*?)<\/article>/g)];
  assert.equal(articles.length, 5);
  for (const [, article] of articles)
    assert.equal(article.match(/<li>[^<]+<\/li>/g)?.length, 4);
  for (const [tag, href] of html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>/g)) {
    if (href.startsWith("#")) assert.doesNotMatch(tag, /target=/);
    else assert.match(tag, /target="_blank" rel="noopener noreferrer"/);
  }
});

test("in-place SVG updates match the full drawing throughout a squat", () => {
  const attributes = (svg) =>
    Array.from(svg.matchAll(/<(?:g transform|path d)="([^"]+)"/g), (m) => m[1]);
  const nodes = attributes(draw(0)).map((value) => ({
    value,
    getAttribute() {
      return this.value;
    },
    setAttribute(key, v) {
      this.value = v;
    },
  }));
  for (let i = 0; i <= 100; i++) {
    const depth = Math.sin((Math.PI * i) / 100) ** 2;
    draw(depth, nodes);
    assert.deepEqual(
      nodes.map((n) => n.value),
      attributes(draw(depth))
    );
    assert.doesNotMatch(draw(depth), /NaN|Infinity|undefined/);
  }
});

test("section order, five project links or status, fixed contacts and local athlete", () => {
  const sections = Array.from(
    html.matchAll(/<section [^>]*id="([^"]+)"/g),
    (m) => m[1]
  );
  assert.deepEqual(sections, [
    "intro",
    "education",
    "experience",
    "projects",
    "sport",
  ]);
  const navigation = html.split('<nav class="sections"')[1].split("</nav>")[0];
  const path = navigation.match(/<path d="([^"]+)"/)[1];
  const checkpoints = [...navigation.matchAll(/--checkpoint:(\d+)%/g)];
  assert.equal(checkpoints.length, sections.length);
  checkpoints.forEach(([, x], i) => {
    assert.ok(path.split("\n").some(line => line.endsWith(x + " " + i * 100)));
  });
  const stops = [...navigation.matchAll(/--position:([\d.]+)" href="#([^"]+)" aria-label="([^"]+)"/g)];
  assert.deepEqual(stops.map((stop) => stop[2]), sections);
  stops.forEach(([, position, , label], i) => {
    assert.equal(Number(position), i / (sections.length - 1));
    assert.ok(navigation.includes(`class="destination">${label}</span>`));
  });
  assert.equal(projects.length, 5);
  const body = html.split("<main")[1];
  let last = 0;
  for (const item of projects) {
    const next = body.indexOf(item.title);
    assert.ok(next > last);
    last = next;
  }
  assert.match(body, /Ghost Bus Tracker <small>In progress/);
  assert.ok(body.indexOf('id="athlete"') > body.indexOf('id="sport"'));
  assert.ok(body.indexOf('id="records"') > body.indexOf('id="athlete"'));
  assert.doesNotMatch(html, /<footer|--foot:/);
  const header = html.split("<header>")[1].split("</header>")[0];
  for (const name of ["LinkedIn", "GitHub", "Email"]) {
    assert.ok(
      header.includes('aria-label="' + name + '" title="' + name + '"><svg')
    );
    assert.ok(!header.includes(">" + name + "<"));
  }
  assert.doesNotMatch(
    html.split("<header>")[1].split("</header>")[0],
    /Limerick/
  );
});
test("personal bests highlight on hover without a selection", () => {
  const records = html.split('id="records"')[1].split('</section>')[0];
  assert.doesNotMatch(records, /<button|aria-pressed/);
  assert.match(html, /#records > div:hover strong/);
  for (const { lift, kg } of sport.records)
    assert.ok(records.includes(`<span>${lift}</span><strong>${kg} kg</strong>`));
});

test("theme, section progress and sport-only movement", (t) => {
  const events = {};
  const element = () => ({
    dataset: {},
    setAttribute(name, value) {
      this[name] = value;
    },
    removeAttribute(name) {
      delete this[name];
    },
  });
  const root = { ...element(), scrollHeight: 4000 };
  const theme = element();
  const links = ["intro", "education", "experience", "projects", "sport"].map(
    (id) => ({ ...element(), hash: "#" + id })
  );
  const rail = {
    style: {
      setProperty(k, v) {
        this[k] = v;
      },
    },
    querySelectorAll: () => links,
  };
  const rect = (top) => ({
    getBoundingClientRect: () => ({
      top: top - globalThis.scrollY,
      height: 400,
    }),
  });
  const targets = {
    header: { offsetHeight: 80 },
    "#theme": theme,
    ".rail": rail,
    "#athlete": { ...rect(3232), querySelectorAll: () => [] },
  };
  links.forEach((link, i) => {
    targets[link.hash] = rect(80 + [0, 800, 1250, 1800, 3000][i]);
  });
  const motion = {
    matches: false,
    addEventListener(_, fn) {
      events.motion = fn;
    },
  };
  const env = {
    document: {
      documentElement: root,
      querySelector: (q) => targets[q] ?? element(),
    },
    innerHeight: 1000,
    scrollY: 0,
    localStorage: { setItem() {} },
    matchMedia: (q) =>
      q.includes("motion") ? motion : { matches: true, addEventListener() {} },
    addEventListener: (name, fn) => (events[name] = fn),
    requestAnimationFrame: (fn) => fn(),
    ResizeObserver: class {
      observe() {}
    },
  };
  for (const [k, v] of Object.entries(env)) {
    globalThis[k] = v;
    t.after(() => {
      delete globalThis[k];
    });
  }
  const frames = [];
  mount((d) => frames.push(d));
  assert.equal(theme.title, "Switch to light mode");
  theme.onclick();
  assert.equal(root.dataset.theme, "light");
  const scroll = (y) => {
    globalThis.scrollY = y;
    events.scroll();
  };
  scroll(800);
  assert.equal(links[1]["aria-current"], "location");
  assert.equal(rail.style["--progress"], "0.25");
  scroll(2200);
  assert.equal(links[3]["aria-current"], "location");
  assert.ok(Math.abs(Number(rail.style["--progress"]) - 5 / 6) < 0.001);
  assert.deepEqual(frames, []);
  scroll(2720);
  assert.equal(frames.at(-1), 1);
  assert.deepEqual(frames, [1]);
  scroll(3000);
  assert.equal(rail.style["--progress"], "1");
  assert.equal(frames.at(-1), 0);
  motion.matches = true;
  events.motion();
  scroll(2720);
  assert.equal(frames.at(-1), 0);
});

test("refresh starts at the top without overriding incoming section links", () => {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  for (const type of ["reload", "navigate", "back_forward"]) {
    for (const hash of ["", "#sport"]) {
      let url = "https://dhruvpunj.vercel.app/?preview=1" + hash;
      let top = 3000;
      const history = {
        scrollRestoration: "auto",
        replaceState(_, __, href) { url = href; },
      };
      let show;
      runInNewContext(script, {
        performance: { getEntriesByType: () => [{ type }] },
        history,
        location: { hash, href: url },
        addEventListener: (event, fn) => { if (event === "pageshow") show = fn; },
        scrollTo: (opts) => { top = opts.top; },
        requestAnimationFrame: (fn) => fn(),
      });
      const reload = type === "reload";
      assert.equal(history.scrollRestoration, reload ? "manual" : "auto");
      show?.();
      assert.equal(top, reload ? 0 : 3000);
      assert.equal(url, "https://dhruvpunj.vercel.app/?preview=1" + (reload ? "" : hash));
      assert.equal(history.scrollRestoration, "auto");
    }
  }
});
