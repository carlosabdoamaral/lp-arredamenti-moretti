import { initMenu } from "./menu.js";
import { initHeader, initHeroRuler, initReveal } from "./reveal.js";

initMenu();
initHeader();
initHeroRuler();
initReveal();

// Dispara a entrada do hero quando a primeira imagem estiver pronta (ou após 1,2 s).
const heroImg = document.querySelector(".hero__media img");
const start = () => document.documentElement.classList.add("is-ready");
if (!heroImg || heroImg.complete) requestAnimationFrame(start);
else {
  heroImg.addEventListener("load", start, { once: true });
  heroImg.addEventListener("error", start, { once: true });
  setTimeout(start, 1200);
}
