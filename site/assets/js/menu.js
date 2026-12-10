// Menu em tela cheia: abre/fecha, Esc, foco preso, fecha ao clicar num link.
export function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  if (!toggle || !menu) return;
  const label = toggle.querySelector(".menu-toggle__label");
  const focusables = () => [toggle, ...menu.querySelectorAll("a[href], button")];

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
    if (label) label.textContent = open ? "Chiudi" : "Menu";
    menu.classList.toggle("is-open", open);
    menu.inert = !open;
    document.body.classList.toggle("is-locked", open);
    document.querySelector(".site-header")?.classList.remove("is-hidden");
    if (open) menu.querySelector("a")?.focus({ preventScroll: true });
  };

  menu.inert = true;
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (!menu.classList.contains("is-open")) return;
    if (e.key === "Escape") { setOpen(false); toggle.focus(); }
    if (e.key === "Tab") {
      const els = focusables();
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
