"use strict";
document.documentElement.classList.add("js");
const cfg = window.GDM_RESOURCES || {};
const valueAt = key => key.split(".").reduce((o, k) => o?.[k], cfg);

function validURL(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value, document.baseURI);
    // Permit relative paths, HTTPS and HTTP only; avoid script or data URLs.
    return ["https:", "http:", "file:"].includes(url.protocol) ? value.trim() : null;
  } catch (_) { return null; }
}

function updateResources() {
  document.querySelectorAll("[data-resource]").forEach(el => {
    const url = validURL(valueAt(el.dataset.resource));
    const label = el.dataset.label || el.textContent.trim();
    if (!url) return;
    const link = document.createElement("a");
    link.className = el.className.replace("pending", "available");
    link.href = url;
    link.textContent = label;
    if (/^https?:\/\//i.test(url)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", label + " (opens in a new tab)");
    }
    el.replaceWith(link);
  });
}
updateResources();

const menu = document.querySelector("#nav-toggle");
const sidebar = document.querySelector("#course-nav");
if (menu && sidebar) {
  menu.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(open));
  });
  sidebar.addEventListener("click", e => {
    if (e.target.closest("a") && sidebar.classList.contains("is-open")) {
      sidebar.classList.remove("is-open");
      menu.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
      sidebar.classList.remove("is-open");
      menu.setAttribute("aria-expanded", "false");
      menu.focus();
    }
  });
}

const filter = document.querySelector("#schedule-search");
const rows = [...document.querySelectorAll("[data-meeting]")];
const groups = [...document.querySelectorAll("[data-schedule-filter]")];
let kind = "all";
function filterSchedule() {
  const q = (filter?.value || "").trim().toLowerCase();
  let count = 0;
  rows.forEach(row => {
    const match = (kind === "all" || row.dataset.meeting === kind) &&
      row.textContent.toLowerCase().includes(q);
    row.hidden = !match;
    count += Number(match);
  });
  const status = document.querySelector("#schedule-count");
  if (status) status.textContent = count + " of " + rows.length + " meetings";
  const empty = document.querySelector("#schedule-empty");
  if (empty) empty.hidden = count !== 0;
}
filter?.addEventListener("input", filterSchedule);
groups.forEach(btn => btn.addEventListener("click", () => {
  kind = btn.dataset.scheduleFilter;
  groups.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  filterSchedule();
}));
if (rows.length) filterSchedule();

const dialog = document.querySelector("#search-dialog");
const input = document.querySelector("#site-search");
const results = document.querySelector("#search-results");
const openSearch = () => {
  if (!dialog?.showModal) return;
  if (!dialog.open) dialog.showModal();
  input?.focus();
};
document.querySelectorAll("[data-open-search]").forEach(btn => btn.addEventListener("click", openSearch));
document.querySelector("[data-close-search]")?.addEventListener("click", () => dialog.close());
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault(); openSearch();
  }
});
dialog?.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});
function showSearch() {
  if (!input || !results) return;
  const tokens = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const pool = window.GDM_SEARCH || [];
  const hits = pool.filter(x => tokens.every(t => (x.title+" "+x.detail).toLowerCase().includes(t))).slice(0, 12);
  results.replaceChildren();
  hits.forEach(hit => {
    const item = document.createElement("li");
    const link = document.createElement("a"); link.href = hit.href;
    const strong = document.createElement("strong"); strong.textContent = hit.title;
    const small = document.createElement("span"); small.textContent = hit.detail;
    link.append(strong, small); item.append(link); results.append(item);
  });
  if (!hits.length) {
    const li = document.createElement("li");
    li.className = "empty"; li.textContent = "No matching pages or topics."; results.append(li);
  }
}
input?.addEventListener("input", showSearch);
showSearch();
