// main.js — entrypoint: build the header nav once, start the router,
// and wire the mobile menu button. No network: everything is local.

import { META } from "./data.js";
import { navLinks, startRouter } from "./router.js";

const header = document.querySelector("header.site-nav");
header.innerHTML = `
  <div class="nav-inner">
    <a class="brand" href="#/">
      <span class="brand-mark" aria-hidden="true">SN</span>
      <span class="brand-text"><strong>${META.brand}</strong><small>${META.tagline}</small></span>
    </a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav">Menu</button>
    <nav id="main-nav" aria-label="Navigasi utama">${navLinks("")}</nav>
  </div>`;

const menuBtn = header.querySelector(".menu-btn");
const nav = header.querySelector("#main-nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("footer.site-footer").innerHTML = `
  <p><strong>${META.brand}</strong> — ${META.tagline}. Data: BPS (Statistics Indonesia) dan World Bank, 2020–2024. Diperbarui ${META.updated}.</p>
  <p>Situs peraga independen; bukan situs resmi Badan Pusat Statistik. Semua angka tersimpan di berkas situs ini dan dimuat tanpa jaringan.</p>`;

startRouter();
