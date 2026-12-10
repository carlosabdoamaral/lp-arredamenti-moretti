const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Comparador desenho → realidade: arrasto/teclado pelo range e um "passeio" automático na primeira vez que aparece.
export function initCompare() {
  document.querySelectorAll(".compare__stage").forEach((stage) => {
    const range = stage.querySelector(".compare__range");
    const set = (v) => stage.style.setProperty("--pos", `${v}%`);
    range.addEventListener("input", () => { stage.dataset.touched = "1"; set(range.value); });
    if (reduced || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 2400;
      const tick = (t) => {
        if (stage.dataset.touched) return;
        const k = Math.min((t - start) / dur, 1);
        // 50 → 88 → 50: mostra quase todo o desenho e volta
        const v = 50 + 38 * Math.sin(Math.PI * k);
        set(v.toFixed(1)); range.value = v;
        if (k < 1) requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), 400);
    }, { threshold: 0.6 });
    io.observe(stage);
  });
}

// Fachada de vídeo: o iframe do Vimeo (dnt=1) só é criado depois do clique.
export function initVideos() {
  document.querySelectorAll(".video__facade").forEach((btn) => {
    btn.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.src = `https://player.vimeo.com/video/${btn.dataset.vimeo}?autoplay=1&dnt=1&title=0&byline=0&portrait=0&color=e31818`;
      frame.title = btn.getAttribute("aria-label").replace("Guarda il video: ", "Video: ");
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      const box = document.createElement("div");
      box.className = "video__facade";
      box.appendChild(frame);
      btn.replaceWith(box);
      frame.focus();
    }, { once: true });
  });
}

// Contadores da faixa de números.
export function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const fmt = { format: (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".") };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const el = entry.target;
      const end = Number(el.dataset.count);
      const from = el.hasAttribute("data-plain") ? 1900 : 0;
      const plain = el.hasAttribute("data-plain");
      const start = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const k = Math.min((t - start) / dur, 1);
        const v = Math.round(from + (end - from) * (1 - Math.pow(1 - k, 3)));
        el.textContent = plain ? String(v) : fmt.format(v);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.8 });
  els.forEach((el) => io.observe(el));
}

// Formulário de orçamento: valida e abre o e-mail já preenchido (demo sem servidor).
export function initForm() {
  const form = document.getElementById("form-preventivo");
  if (!form) return;
  const status = form.querySelector(".form__status");
  const TO = "info@arredamentimoretti.it";

  const setError = (field, msg) => {
    const wrap = field.closest(".field, .consent");
    wrap.querySelector(".error")?.remove();
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    if (!msg) return;
    const p = document.createElement("p");
    p.className = "error";
    p.id = `${field.name}-error`;
    p.textContent = msg;
    wrap.appendChild(p);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", p.id);
  };

  const messageFor = (f) => {
    if (f.validity.valueMissing) {
      if (f.type === "checkbox") return "Per inviare la richiesta serve il consenso al trattamento dei dati.";
      if (f.tagName === "SELECT") return "Scegliete il tipo di locale.";
      return "Campo obbligatorio.";
    }
    if (f.validity.typeMismatch) return "Inserite un indirizzo e-mail valido.";
    return "";
  };

  form.querySelectorAll("input, select, textarea").forEach((f) => {
    f.addEventListener("blur", () => { if (f.required || f.value) setError(f, messageFor(f)); });
    f.addEventListener("input", () => { if (f.getAttribute("aria-invalid")) setError(f, messageFor(f)); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll("[required]").forEach((f) => {
      const msg = messageFor(f);
      setError(f, msg);
      if (msg && !first) first = f;
    });
    if (first) { first.focus(); status.textContent = "Controllate i campi evidenziati."; return; }

    const d = new FormData(form);
    const val = (k) => (d.get(k) || "").toString().trim();
    const subject = `Richiesta preventivo: ${val("tipo")} a ${val("citta")}`;
    const body = [
      `Nome: ${val("nome")}`,
      val("locale") && `Azienda o locale: ${val("locale")}`,
      `Tipo di locale: ${val("tipo")}`,
      `Città: ${val("citta")}`,
      `Fase del progetto: ${val("fase")}`,
      val("telefono") && `Telefono: ${val("telefono")}`,
      `E-mail: ${val("email")}`,
      "",
      val("messaggio"),
    ].filter((l) => l !== "" && l !== false && l !== undefined).join("\n");
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Grazie! Si sta aprendo la vostra e-mail con il messaggio pronto: inviatelo a ${TO}. Se non si apre, scriveteci direttamente o chiamate lo 0422 450550.`;
  });
}
