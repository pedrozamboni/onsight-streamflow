// Free station explorer: published CAMELS-BR streamflow summaries (data/stations.json), no model output.
(function () {
  const T = {
    pt: {
      code: "Código ANA", area: "Área de drenagem", period: "Período medido", cov: "dias com dado",
      qm: "Vazão média (Qmédia)", q50: "Q50", q90: "Q90", q95: "Q95", q710: "Q7,10",
      q90d: "superada em 90 % do tempo", q95d: "superada em 95 % do tempo", q50d: "mediana",
      q710d: "mínima de 7 dias, retorno de 10 anos", qesp: "Vazão específica", reg: "Grau de regularização",
      regd: "volume dos reservatórios a montante ÷ vazão anual", na: "não calculada",
      fdc: "Curva de permanência", fdcx: "% do tempo em que a vazão é superada",
      mo: "Vazão média mensal", m3s: "m³/s",
      months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      csv: "Baixar CSV", years: "anos de dados", none: "Nenhuma estação encontrada",
      exceed: p => `superada em ${p} % do tempo`, ask: "Pedir relatório deste ponto",
    },
    en: {
      code: "ANA code", area: "Drainage area", period: "Measured period", cov: "days with data",
      qm: "Mean flow (Qmean)", q50: "Q50", q90: "Q90", q95: "Q95", q710: "Q7,10",
      q90d: "exceeded 90 % of the time", q95d: "exceeded 95 % of the time", q50d: "median",
      q710d: "7-day low flow, 10-year return", qesp: "Specific discharge", reg: "Degree of regulation",
      regd: "upstream reservoir volume ÷ annual flow", na: "not computed",
      fdc: "Flow duration curve", fdcx: "% of time the flow is exceeded",
      mo: "Mean monthly flow", m3s: "m³/s",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      csv: "Download CSV", years: "years of data", none: "No station found",
      exceed: p => `exceeded ${p} % of the time`, ask: "Request a report for this site",
    },
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "pt");
  const t = () => T[lang()];
  const nf = (v, d) => v == null ? "—" : Number(v).toLocaleString(lang() === "en" ? "en-US" : "pt-BR",
    { maximumSignificantDigits: d || 3 });
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  let DATA, META, map, layer, sel = null, markers = {};
  const $ = id => document.getElementById(id);
  const tip = $("tip");

  function showTip(html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.min(window.innerWidth - w - 8, Math.max(8, x - w / 2)) + "px";
    tip.style.top = (y - h - 12 < 8 ? y + 16 : y - h - 12) + "px";
  }
  const hideTip = () => { tip.hidden = true; };

  // ---------------------------------------------------------------- charts (plain SVG)
  const NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function niceTicksLog(lo, hi) {
    const out = [];
    for (let e = Math.floor(Math.log10(lo)); e <= Math.ceil(Math.log10(hi)); e++)
      [1, 2, 5].forEach(m => { const v = m * 10 ** e; if (v >= lo * 0.999 && v <= hi * 1.001) out.push(v); });
    return out.length > 6 ? out.filter((v, i) => String(v).replace(/0|\./g, "").startsWith("1")) : out;
  }
  function niceTicksLin(hi) {
    const step = 10 ** Math.floor(Math.log10(hi / 4 || 1));
    const s = [1, 2, 5, 10].map(m => m * step).find(x => hi / x <= 5) || step * 10;
    const out = [0]; while (out[out.length - 1] < hi) out.push(+(out[out.length - 1] + s).toPrecision(12)); return out;
  }

  function fdcChart(s) {
    const W = 520, H = 230, L = 54, R = 12, Tp = 12, B = 34;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": t().fdc });
    const pts = META.exceed.map((p, i) => [p, s.fdc[i]]).filter(d => d[1] != null && d[1] > 0);
    if (pts.length < 2) return svg;
    const ys = pts.map(d => d[1]);
    const lo = Math.min(...ys), hi = Math.max(...ys);
    const l0 = Math.log10(lo) - 0.05, l1 = Math.log10(hi) + 0.05;
    const x = p => L + (p / 100) * (W - L - R);
    const y = v => Tp + (1 - (Math.log10(v) - l0) / (l1 - l0)) * (H - Tp - B);
    const g = el("g", {}, svg);
    niceTicksLog(10 ** l0, 10 ** l1).forEach(v => {
      el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: "grid" }, g);
      el("text", { x: L - 8, y: y(v) + 4, "text-anchor": "end", class: "tick" }, g).textContent = nf(v, 2);
    });
    [0, 20, 40, 60, 80, 100].forEach(p => {
      el("text", { x: x(p), y: H - B + 18, "text-anchor": "middle", class: "tick" }, g).textContent = p + " %";
    });
    el("text", { x: (L + W - R) / 2, y: H - 2, "text-anchor": "middle", class: "axis-t" }, g).textContent = t().fdcx;
    el("text", { x: 12, y: Tp + (H - Tp - B) / 2, transform: `rotate(-90 12 ${Tp + (H - Tp - B) / 2})`, "text-anchor": "middle", class: "axis-t" }, g).textContent = t().m3s;
    el("path", { d: pts.map((d, i) => (i ? "L" : "M") + x(d[0]).toFixed(1) + "," + y(d[1]).toFixed(1)).join(""), class: "line" }, g);
    [[90, s.q90], [95, s.q95]].forEach(([p, v]) => {
      if (!(v > 0)) return;
      el("circle", { cx: x(p), cy: y(v), r: 4.5, class: "ref-dot" }, g);
      const up = p === 90;   // Q90 label above-left, Q95 below-left: they never collide
      el("text", { x: x(p) - 8, y: y(v) + (up ? -9 : 17), "text-anchor": "end", class: "ref-t" }, g).textContent = "Q" + p;
    });
    const dot = el("circle", { r: 5, class: "hover-dot", visibility: "hidden" }, g);
    pts.forEach(d => {
      const hit = el("circle", { cx: x(d[0]), cy: y(d[1]), r: 14, class: "hit" }, g);
      const on = e => {
        dot.setAttribute("cx", x(d[0])); dot.setAttribute("cy", y(d[1])); dot.setAttribute("visibility", "visible");
        showTip(`<b>${nf(d[1])} m³/s</b><br>${t().exceed(d[0])}`, e.clientX, e.clientY);
      };
      hit.addEventListener("mousemove", on); hit.addEventListener("click", on);
      hit.addEventListener("mouseleave", () => { dot.setAttribute("visibility", "hidden"); hideTip(); });
    });
    return svg;
  }

  function monthChart(s) {
    const W = 520, H = 200, L = 54, R = 12, Tp = 12, B = 26;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": t().mo });
    const hi = Math.max(...s.mo.filter(v => v != null));
    if (!(hi > 0)) return svg;
    const ticks = niceTicksLin(hi), top = ticks[ticks.length - 1];
    const bw = (W - L - R) / 12, y = v => Tp + (1 - v / top) * (H - Tp - B);
    const g = el("g", {}, svg);
    ticks.forEach(v => {
      el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: v ? "grid" : "base" }, g);
      el("text", { x: L - 8, y: y(v) + 4, "text-anchor": "end", class: "tick" }, g).textContent = nf(v, 3);
    });
    s.mo.forEach((v, i) => {
      const x0 = L + i * bw + 3, w = bw - 6, h = v == null ? 0 : Math.max(0, y(0) - y(v));
      const rr = Math.min(4, h, w / 2);
      const yy = y(0) - h;
      if (h > 0) el("path", { class: "bar", d: `M${x0},${y(0)}V${yy + rr}Q${x0},${yy} ${x0 + rr},${yy}H${x0 + w - rr}Q${x0 + w},${yy} ${x0 + w},${yy + rr}V${y(0)}Z` }, g);
      el("text", { x: x0 + w / 2, y: H - 8, "text-anchor": "middle", class: "tick" }, g).textContent = t().months[i];
      const hit = el("rect", { x: L + i * bw, y: Tp, width: bw, height: H - Tp - B, class: "hit" }, g);
      const on = e => showTip(`<b>${t().months[i]}</b><br>${nf(v)} m³/s`, e.clientX, e.clientY);
      hit.addEventListener("mousemove", on); hit.addEventListener("click", on);
      hit.addEventListener("mouseleave", hideTip);
    });
    return svg;
  }

  // ---------------------------------------------------------------- panel
  function csv(s) {
    const rows = [["codigo_ana", s.id], ["nome", s.n], ["lat", s.la], ["lon", s.lo], ["area_km2", s.a],
      ["periodo", `${s.y0}-${s.y1}`], ["qmedia_m3s", s.qm], ["q50_m3s", s.q50], ["q90_m3s", s.q90],
      ["q95_m3s", s.q95], ["q7_10_m3s", s.q710 ?? ""], ["vazao_especifica_l_s_km2", s.qesp ?? ""]];
    META.exceed.forEach((p, i) => rows.push([`permanencia_${p}pct_m3s`, s.fdc[i] ?? ""]));
    s.mo.forEach((v, i) => rows.push([`media_mes_${i + 1}_m3s`, v ?? ""]));
    rows.push(["fonte", META.source]);
    const blob = new Blob([rows.map(r => r.join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `onsight_${s.id}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function render() {
    const s = sel; const d = $("detail");
    if (!s) { d.hidden = true; $("empty").hidden = false; return; }
    const k = t();
    $("empty").hidden = true; d.hidden = false;
    const stat = (lab, v, desc, unit = "m³/s", big) =>
      `<div class="kv${big ? " big" : ""}"><span>${lab}</span><b>${v == null ? `<i>${k.na}</i>` : nf(v) + ` <small>${unit}</small>`}</b>${desc ? `<em>${desc}</em>` : ""}</div>`;
    d.innerHTML = `
      <h2>${s.n}</h2>
      <p class="meta">${k.code} <b>${s.id}</b> · ${k.area} <b>${nf(s.a)} km²</b><br>${k.period} <b>${s.y0}–${s.y1}</b> · ${nf(s.cov, 3)} % ${k.cov}</p>
      <div class="kvs">
        ${stat(k.qm, s.qm, "", "m³/s", true)}
        ${stat(k.q90, s.q90, k.q90d)}
        ${stat(k.q95, s.q95, k.q95d)}
        ${stat(k.q710, s.q710, s.q710 == null ? "" : `${k.q710d} · ${s.ny} ${k.years}`)}
        ${stat(k.q50, s.q50, k.q50d)}
        ${stat(k.qesp, s.qesp, "", "L/s/km²")}
        ${s.reg != null ? stat(k.reg, s.reg, k.regd, "%") : ""}
      </div>
      <h3>${k.fdc}</h3><div id="c1"></div>
      <h3>${k.mo}</h3><div id="c2"></div>
      <div class="panel-actions">
        <button type="button" class="btn btn-outline btn-sm" id="dl">${k.csv}</button>
        <a class="btn btn-sm" href="./?assunto=relatorio&estacao=${s.id}#contact">${k.ask}</a>
      </div>`;
    $("c1").appendChild(fdcChart(s));
    $("c2").appendChild(monthChart(s));
    $("dl").onclick = () => csv(s);
  }

  function pick(s, fly) {
    if (sel && markers[sel.id]) markers[sel.id].setStyle({ radius: 4, weight: 1, fillColor: "#0067cc" });
    sel = s;
    const m = markers[s.id];
    m.setStyle({ radius: 8, weight: 2, fillColor: "#18099a" }); m.bringToFront();
    if (fly) map.flyTo([s.la, s.lo], Math.max(map.getZoom(), 7), { duration: 0.8 });
    history.replaceState(null, "", `?estacao=${s.id}` + (lang() === "en" ? "&lang=en" : ""));
    render();
    if (window.innerWidth < 900) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------------------------------------------------------------- search
  function search() {
    const q = norm($("q").value.trim()); const ul = $("hits");
    if (q.length < 2) { ul.hidden = true; return; }
    const hits = DATA.filter(s => norm(s.n).includes(q) || String(s.id).startsWith(q)).slice(0, 8);
    ul.innerHTML = hits.length ? hits.map(s => `<li role="option" data-id="${s.id}"><b>${s.n}</b><span>${s.id} · ${nf(s.a)} km²</span></li>`).join("")
      : `<li class="none">${t().none}</li>`;
    ul.hidden = false;
  }

  function init() {
    map = L.map("map", { zoomControl: true, preferCanvas: true, minZoom: 3 }).setView([-15, -54], 4);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 13, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
    DATA.forEach(s => {
      const m = L.circleMarker([s.la, s.lo], { radius: 4, weight: 1, color: "#fff", fillColor: "#0067cc", fillOpacity: 0.9 });
      m.on("click", () => pick(s, false));
      m.bindTooltip(`<b>${s.n}</b><br>${s.id}`, { direction: "top", offset: [0, -4] });
      m.addTo(layer); markers[s.id] = m;
    });
    $("q").addEventListener("input", search);
    $("q").addEventListener("keydown", e => {
      if (e.key === "Enter") { const li = $("hits").querySelector("li[data-id]"); if (li) li.click(); }
      if (e.key === "Escape") $("hits").hidden = true;
    });
    $("hits").addEventListener("click", e => {
      const li = e.target.closest("li[data-id]"); if (!li) return;
      $("hits").hidden = true; $("q").value = "";
      pick(DATA.find(s => s.id === +li.dataset.id), true);
    });
    document.addEventListener("click", e => { if (!e.target.closest(".tool-search")) $("hits").hidden = true; });
    document.addEventListener("langchange", render);
    const want = +new URLSearchParams(location.search).get("estacao");
    const s0 = DATA.find(s => s.id === want);
    if (s0) { pick(s0, false); map.setView([s0.la, s0.lo], 7); }
  }

  fetch("data/stations.json?v=20261230160000").then(r => r.json()).then(j => {
    DATA = j.stations; META = j.meta;
    if (window.L) init(); else window.addEventListener("load", init);
  });
})();
