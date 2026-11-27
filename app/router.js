// router.js — hash routing: one route per section, no page reload.
// Routes: #/ (home), #/population, #/economy, #/labour, #/prices, #/trade, #/sources.

import { viewHome, viewPopulation, wirePopulation, viewEconomy, wireEconomy, viewLabour, viewPrices, viewTrade, viewSources } from "./views.js";

const ROUTES = [
  { path: "", name: "Beranda", render: viewHome, wire: null },
  { path: "population", name: "Penduduk", render: viewPopulation, wire: wirePopulation },
  { path: "economy", name: "Ekonomi", render: viewEconomy, wire: wireEconomy },
  { path: "labour", name: "Ketenagakerjaan", render: viewLabour, wire: null },
  { path: "prices", name: "Harga", render: viewPrices, wire: null },
  { path: "trade", name: "Perdagangan", render: viewTrade, wire: null },
  { path: "sources", name: "Sumber Data", render: viewSources, wire: null },
];

export function navLinks(current) {
  return ROUTES.map((r) =>
    `<a href="#/${r.path}"${r.path === current ? ' aria-current="page" class="active"' : ""}>${r.name}</a>`).join("");
}

export function route() {
  const hash = window.location.hash || "#/";
  const path = hash.replace(/^#\/?/, "").split("/")[0];
  const found = ROUTES.find((r) => r.path === path);
  const page = found || ROUTES[0];
  const app = document.getElementById("app");
  app.innerHTML = page.render();
  if (page.wire) page.wire(app);
  document.querySelectorAll("header.site-nav nav a").forEach((a) => {
    const isCurrent = a.getAttribute("href") === `#/${page.path}`;
    a.classList.toggle("active", isCurrent);
    if (isCurrent) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}

export function startRouter() {
  window.addEventListener("hashchange", route);
  route();
}
