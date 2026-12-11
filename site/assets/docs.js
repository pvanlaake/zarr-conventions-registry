// Renders the Markdown files in site/docs/ on the documentation page.
// The page is selected with ?p=<name>; in-page anchors work as usual.
const REPO_BLOB =
  "https://github.com/pvanlaake/zarr-conventions-registry/blob/main/";
const DOC_BASE = "site/docs/";
const PAGES = {
  index: "Overview",
  "how-to-register": "How to register",
  "how-to-write-a-convention": "How to write a convention",
  composability: "Composability",
};

const slug = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

async function showDoc() {
  const params = new URLSearchParams(location.search);
  const page = params.get("p") in PAGES ? params.get("p") : "index";

  document.getElementById("docs-tabs").innerHTML = Object.entries(PAGES)
    .map(
      ([k, v]) =>
        `<a href="docs.html?p=${k}"${k === page ? ' class="docs-tab-active"' : ""}>${v}</a>`,
    )
    .join("");

  const el = document.getElementById("docs-content");
  try {
    const res = await fetch(`docs/${page}.md`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    el.innerHTML = marked.parse(await res.text());
  } catch (err) {
    el.innerHTML = `<p class="loading">Could not load the documentation (${err.message}).</p>`;
    return;
  }
  document.title = `${PAGES[page]} — Zarr Conventions Registry`;

  el.querySelectorAll("h1, h2, h3, h4").forEach((h) => {
    h.id = slug(h.textContent);
  });

  // Links to other docs stay on this page; other relative links go to GitHub.
  el.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) return;
    const u = new URL(href, "https://x/" + DOC_BASE);
    const path = u.pathname.slice(1);
    const m = path.match(/^site\/docs\/([^/]+)\.md$/);
    a.href =
      m && m[1] in PAGES
        ? `docs.html?p=${m[1]}${u.hash}`
        : REPO_BLOB + path + u.hash;
  });

  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
}

showDoc();
