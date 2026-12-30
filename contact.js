// Contact form: no server, no third party. It composes an e-mail in the visitor's own mail app.
(function () {
  const TO = "mail.pedrozamboni@gmail.com";
  const f = document.getElementById("cform");
  if (!f) return;
  const en = () => document.documentElement.lang === "en";

  // ?assunto=relatorio&estacao=12345 (links from the free lookup) pre-fill the form
  const q = new URLSearchParams(location.search);
  const a = q.get("assunto");
  if (a && f.assunto.querySelector(`option[value="${CSS.escape(a)}"]`)) f.assunto.value = a;
  const st = q.get("estacao");
  if (st && /^\d{6,9}$/.test(st))
    f.msg.value = (en() ? `I would like a hydrology report near ANA station ${st}.\n\n`
                        : `Gostaria de um relatório hidrológico próximo à estação ANA ${st}.\n\n`);

  f.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    [f.nome, f.email, f.assunto, f.msg].forEach(el => {
      const bad = !el.value.trim() || (el.type === "email" && !el.checkValidity());
      el.classList.toggle("invalid", bad);
      el.setAttribute("aria-invalid", String(bad));
      if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    const subj = f.assunto.options[f.assunto.selectedIndex].text.trim();
    const org = f.org.value.trim();
    const L = en() ? ["Name", "E-mail", "Organisation"] : ["Nome", "E-mail", "Organização"];
    const body = `${f.msg.value.trim()}\n\n--\n${L[0]}: ${f.nome.value.trim()}\n${L[1]}: ${f.email.value.trim()}` +
      (org ? `\n${L[2]}: ${org}` : "");
    location.href = `mailto:${TO}?subject=${encodeURIComponent(`[Onsight AI] ${subj}${org ? " · " + org : ""}`)}` +
      `&body=${encodeURIComponent(body)}`;
  });
  f.addEventListener("input", e => {
    if (e.target.classList.contains("invalid") && e.target.value.trim()) {
      e.target.classList.remove("invalid"); e.target.setAttribute("aria-invalid", "false");
    }
  });
})();
