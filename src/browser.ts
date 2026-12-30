export function mount(draw: typeof import("./squat.ts").draw) {
  const html = document.documentElement;
  const mode = document.querySelector<HTMLButtonElement>("#theme")!;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function updateTheme() {
    const dark = html.dataset.theme
      ? html.dataset.theme === "dark"
      : system.matches;
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    mode.setAttribute("aria-label", label);
    mode.title = label;
    document
      .querySelector("meta[name=theme-color]")!
      .setAttribute("content", dark ? "#080f1e" : "#f9f8f5");
    return dark;
  }
  mode.onclick = () => {
    html.dataset.theme = updateTheme() ? "light" : "dark";
    try {
      localStorage.setItem("appearance", html.dataset.theme);
    } catch {
      /* Storage is optional for file previews. */
    }
    updateTheme();
  };
  system.addEventListener("change", updateTheme);
  updateTheme();

  const athlete = document.querySelector<SVGElement>("#athlete")!;
  const parts = athlete.querySelectorAll<SVGElement>("g, path");
  const rail = document.querySelector<HTMLElement>(".rail")!;
  const links = [...rail.querySelectorAll<HTMLAnchorElement>("a")];
  const sections = links.map(
    (link) => document.querySelector<HTMLElement>(link.hash)!
  );
  const header = document.querySelector("header")!;
  let pending = false,
    previous = 0,
    current = -1;
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  function redraw() {
    pending = false;
    const end = Math.max(1, html.scrollHeight - innerHeight);
    const position = clamp(scrollY / end) * end;
    // Each stop on the rail corresponds to an anchor below the fixed header.
    const top = header.offsetHeight;
    const stops = sections.map((section) =>
      Math.min(end, section.getBoundingClientRect().top + scrollY - top)
    );
    stops[0] = 0;
    const index = Math.max(
      0,
      stops.findLastIndex((stop) => stop <= position + 1)
    );
    const part =
      index === links.length - 1
        ? 0
        : clamp(
            (position - stops[index]) /
              Math.max(1, stops[index + 1] - stops[index])
          );
    const bounds = athlete.getBoundingClientRect();
    const visibleBottom = innerHeight;
    // Start the rep only when the athlete is in view.
    const start =
      scrollY +
      bounds.top -
      visibleBottom +
      Math.min(bounds.height * 0.72, (visibleBottom - top) * 0.5);
    const finish = Math.min(end, start + Math.max(230, bounds.height));
    const progress = clamp((position - start) / Math.max(1, finish - start));
    const depth =
      reduced.matches || progress === 1 ? 0 : Math.sin(progress * Math.PI) ** 2;
    rail.style.setProperty(
      "--progress",
      String((index + part) / (links.length - 1))
    );
    if (current !== index) {
      links.forEach((link, i) =>
        i === index
          ? link.setAttribute("aria-current", "location")
          : link.removeAttribute("aria-current")
      );
      current = index;
    }
    if (depth !== previous) {
      draw(depth, parts);
      previous = depth;
    }
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(redraw);
    }
  }
  reduced.addEventListener("change", schedule);
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("pageshow", schedule);
  new ResizeObserver(schedule).observe(document.body);
  redraw();
}
