// Cabeçalho que some ao descer e volta ao subir; régua do hero ligada à rolagem; revelações.
export function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    const menuOpen = document.getElementById("menu")?.classList.contains("is-open");
    if (!menuOpen) header.classList.toggle("is-hidden", y > lastY && y > 320);
    lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

export function initHeroRuler() {
  const ruler = document.querySelector(".hero__ruler");
  if (!ruler) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    ruler.style.setProperty("--progress", (0.08 + p * 0.92).toFixed(3));
  };
  window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  update();
}

export function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  els.forEach((el) => io.observe(el));
}
