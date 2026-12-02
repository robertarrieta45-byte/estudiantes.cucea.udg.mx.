/* ============================================================
   cargando :: cuenta atrás 10s → sms1.html?email=...
   Requiere: cfg.js
   ============================================================ */
(() => {
  const _q = (id) => document.getElementById(id);

  const _params = new URLSearchParams(window.location.search);
  const _email  = _params.get("email") || "";

  const chip = _q("email-chip");
  const secs = _q("secs");
  const bar  = _q("bar");

  chip.textContent = _email || "Correo no disponible";

  let t = 10;
  secs.textContent = t;
  bar.style.inlineSize = "0%";

  setTimeout(() => {
    bar.style.inlineSize = "100%";
  }, 50);

  const tick = setInterval(() => {
    t -= 1;
    if (t >= 0) secs.textContent = t;
    if (t <= 0) {
      clearInterval(tick);
      const qs = _email ? `?email=${encodeURIComponent(_email)}` : "";
      window.location.href = `sms1.html${qs}`;
    }
  }, 1000);
})();