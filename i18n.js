// Language switch: Portuguese is the page's built-in text; English lives here.
// The choice comes from ?lang=pt|en, then the saved preference, then Portuguese.
(function () {
  const EN = {
    nav_forecasts: "Forecasts", nav_camera: "Cameras", nav_cases: "Cases", nav_papers: "Papers", nav_about: "About", nav_contact: "Contact",
    hero_eyebrow: "We are Brazil's first AI for rivers",
    hero_title: "We measure and forecast <span>Brazil's rivers</span>",
    hero_text: "Pick any point on a river. Onsight AI delineates the catchment, assembles its rainfall, temperature and evaporation history, and runs AI streamflow forecasts for tomorrow, the week, the season and the year, even where there is no gauging station.",
    cta_contact: "Get in touch", cta_demo: "Watch the demo",
    hero_caption: "Version 1 walkthrough: sign in, explore gauges, delineate a new site and run the demo forecasts.",
    stat1_b: "1,025", stat1: "benchmark catchments in Brazil, with published boundaries",
    stat2: "forecast horizons, from 1 day to 1 year",
    stat3_b: "1 click", stat3: "to delineate a new catchment from any outlet",
    stat4_b: "Probabilities", stat4: "every forecast shows the chance of a flood or a drought",
    plat_eyebrow: "The platform", plat_title: "Everything about a river, in one place",
    f1_title: "Explore benchmark catchments",
    f1_text: "Browse more than a thousand gauged river basins from the CAMELS-BR and CABra benchmark datasets. Each one opens with its boundary, its climate and streamflow series, and its catchment attributes, ready to compare with our own data archive.",
    f1_alt: "Map of benchmark gauges with the gauge list",
    f2_title: "Delineate any outlet",
    f2_text: "Click the map or type coordinates. The platform traces the catchment upstream on global hydrography, snaps to the river network and extracts precipitation, temperature and evapotranspiration averaged over the basin, kept up to date every day.",
    f2_alt: "A newly delineated catchment with its climate series",
    fc_title: "AI streamflow forecasts with honest uncertainty",
    fc_text: "Our AI is trained across hundreds of Brazilian catchments, so it can forecast rivers that have never been gauged. Every forecast comes with its uncertainty band and the probability of passing flood or drought levels.",
    h1_t: "1 day", h1: "Flood warning and operations for today and tomorrow",
    h2_t: "7 days", h2: "Weekly planning, reservoirs and logistics",
    h3_t: "90 days", h3: "The coming rainy or dry season",
    h4_t: "180 to 365 days", h4: "Annual planning, contracts and water risk, with daily output",
    e1_b: "Neural AI", e1: "The most skilful probabilistic forecast",
    e2_b: "AI + physics", e2: "A hybrid model that shows soil moisture and storages",
    e3_b: "Water balance", e3: "AI that conserves mass: water in = water out + storage",
    e4_b: "River network", e4: "Links catchments along the drainage network",
    s1: "Short-range forecast", s1_alt: "7-day forecast with uncertainty bands",
    s2: "Climate scenario to 2100", s2_alt: "Streamflow projection to 2100",
    addons: "Also available: <b>Flow API</b> (API and FEWS integration), <b>Flow Custom</b> (the AI tuned to your gauges and reservoirs) and <b>Flow History</b> (historical simulation, return periods, flood and drought indices).",
    fc_note: "The forecasts shown are illustrative outputs from demonstration models. Our team is finishing the integration of the trained AI models into the platform.",
    cs_eyebrow: "Case · Rio Grande do Sul, May 2024",
    cs_title: "The largest flood in Rio Grande do Sul's history, seen by our AI",
    cs_text: "We tested our AI on the 27 Guaíba catchments (Taquari-Antas, Caí, Sinos and Jacuí) with a model that never saw the years 2010 to 2024. Given the observed rain of April to June 2024, it rebuilt the flood day by day, with the chance of passing each flood level.",
    cs1_b: "13 of 15", cs1: "gauges with the observed peak inside the AI's 90 % range",
    cs2_b: "1 to 2 days", cs2: "of peak-timing error at most gauges",
    cs3_b: "48 % vs 14 %", cs3: "chance of a 10-year flood where it happened, against where it did not",
    cs4_b: "7 stations", cs4: "failed during the flood; there the AI gave the only estimate",
    cs_p1: "A single number is not enough: the median forecast flagged a rare flood at only 5 of the 14 gauges where one occurred, while the probabilities rose on the right days and separated the basins that flooded. At Passo Montenegro, where the station stopped measuring, the AI gave a 55 % chance of passing the 10-year flood.",
    cs_note: "Preliminary results from a single model, simulated with observed rain (not an advance forecast). The final models, now in training, are expected to do better.",
    pp_eyebrow: "Science", pp_title: "Papers and publications",
    pp_text: "We publish the science behind our products. Papers on the Onsight models will be available here as soon as they are published.",
    pp_soon: "In preparation", pp_badge: "Coming soon",
    pp1: "AI streamflow forecasting at any point on Brazil's rivers, including ungauged sites",
    pp2: "Flood probabilities with AI: the Rio Grande do Sul 2024 case",
    pp3: "AI with physics: interpretable hybrid models for Brazilian catchments",
    pp_pub: "Recent team publications", pp_all: "Full publication list →",
    cam_title: "Cameras that measure the river",
    cam_text: "Computer vision and photogrammetry turn images into water level and discharge, without sensors in the water. Readings and photos appear next to each catchment in the platform and give the forecasts live observations.",
    g1_w: "One camera · water level", g1: "The entry option, to monitor many sites at low cost.",
    g2_tag: "In validation", g2_w: "Stereo camera · level and discharge", g2: "Our differentiator: it also measures discharge from the images, in 3D.",
    g3_w: "Camera + LiDAR · level and discharge", g3: "Laser accuracy for fog, night and sites without a staff gauge.",
    rm_eyebrow: "Roadmap", rm_title: "What comes next",
    rm1_b: "Trained AI models", rm1: "Replacing the demo models with the first generation of our AI models.",
    rm2_b: "Integrated cameras", rm2: "Live level and discharge from Onsight Gauge cameras, right in the platform.",
    rm3_b: "Alerts and API", rm3: "Alerts with user-set probabilities, an API and integration with warning systems.",
    ab_eyebrow: "About us", ab_title: "Cutting-edge science for Brazil's rivers",
    ab_text: "Onsight AI grew out of research in artificial intelligence, hydrology and sensing. We combine AI models trained on Brazilian data with low-cost cameras so that any river in the country can be measured and forecast, with the uncertainty always in view.",
    p_role: "Onsight AI · PhD in Water Resources and Sanitation",
    p_text: "Pedro holds a PhD and has international research experience in Germany, as a research associate at TU Dresden (Technische Universität Dresden) in the Geosensor Systems group. The doctorate focused on improving hydrological monitoring with deep learning and photogrammetry, and recent publications include low-cost stereo vision for measuring river water levels.",
    sk_head: "Specialist in", sk1: "Artificial intelligence", sk2: "AI for hydrology", sk3: "Image processing", sk4: "Photogrammetry",
    p_link: "TU Dresden profile →",
    ct_title: "Talk to us",
    ct_text: "Interested in forecasts for your river, a camera pilot, or working together? We'd like to hear from you.",
    ct_linkedin: "Follow us on LinkedIn",
    foot: "Benchmark data: CAMELS-BR and CABra. Map data: Esri, HERE, Garmin, © OpenStreetMap contributors.",
  };

  const PT = {};
  const texts = document.querySelectorAll("[data-i18n]");
  const alts = document.querySelectorAll("[data-i18n-alt]");
  texts.forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
  alts.forEach(el => { PT[el.dataset.i18nAlt] = el.alt; });

  function apply(lang) {
    const d = lang === "en" ? EN : PT;
    texts.forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    alts.forEach(el => { const v = d[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.querySelectorAll(".lang button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang button").forEach(b =>
    b.addEventListener("click", () => apply(b.dataset.lang)));

  const q = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  apply(q === "en" || q === "pt" ? q : saved === "en" ? "en" : "pt");
})();
