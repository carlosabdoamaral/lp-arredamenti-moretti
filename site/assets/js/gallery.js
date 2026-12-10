// Índice de setores: prévia que segue o cursor (desktop) e galeria em <dialog>.
export function initGallery() {
  const dialog = document.querySelector(".gallery");
  const buttons = document.querySelectorAll(".sector__btn");
  if (!dialog || !buttons.length) return;

  const img = dialog.querySelector(".gallery__stage img");
  const title = dialog.querySelector(".gallery__title");
  const credit = dialog.querySelector(".gallery__credit");
  const count = dialog.querySelector(".gallery__count");
  let photos = [];
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + photos.length) % photos.length;
    const p = photos[index];
    img.src = p.src; img.width = p.w; img.height = p.h; img.alt = p.alt;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    count.textContent = `${index + 1} / ${photos.length}`;
    // pré-carrega a próxima
    const next = photos[(index + 1) % photos.length];
    if (next) new Image().src = next.src;
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      photos = JSON.parse(btn.dataset.gallery);
      title.textContent = btn.dataset.title;
      credit.textContent = btn.dataset.credit ? `Design ${btn.dataset.credit}` : "";
      opener = btn;
      show(0);
      dialog.showModal();
      document.body.classList.add("is-locked");
    });
  });

  dialog.querySelector(".gallery__prev").addEventListener("click", () => show(index - 1));
  dialog.querySelector(".gallery__next").addEventListener("click", () => show(index + 1));
  dialog.querySelector(".gallery__close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => { document.body.classList.remove("is-locked"); opener?.focus(); });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  // gesto de arrastar no celular
  let startX = null;
  dialog.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // prévia flutuante só com mouse
  const preview = document.querySelector(".sector-preview");
  if (!preview || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const pImg = preview.querySelector("img");
  let raf = 0;
  const list = document.querySelector(".sectors");
  list.addEventListener("pointermove", (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const x = Math.min(e.clientX + 32, window.innerWidth - preview.offsetWidth - 16);
      const y = Math.min(Math.max(e.clientY - preview.offsetHeight / 2, 16), window.innerHeight - preview.offsetHeight - 16);
      preview.style.setProperty("--x", `${x}px`);
      preview.style.setProperty("--y", `${y}px`);
    });
  });
  buttons.forEach((btn) => {
    btn.addEventListener("pointerenter", () => { pImg.src = btn.dataset.preview; preview.classList.add("is-on"); });
    btn.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
  });
}
