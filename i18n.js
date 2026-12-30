// Language switch: Portuguese is the page's built-in text; English lives here.
// The choice comes from ?lang=pt|en, then the saved preference, then Portuguese.
(function () {
  const EN = {
    nav_forecasts: "Operational forecasting", nav_camera: "Cameras", nav_reports: "Reports", nav_sectors: "Sectors", nav_cases: "Cases", nav_papers: "Papers", nav_about: "About", nav_contact: "Contact",
    sc_eyebrow: "Sectors", sc_title: "Who uses our technology",
    sc_text: "Forecasts, historical series, scenarios and cameras for anyone who depends on a river's water, from planning to daily operations.",
    s1_t: "Energy and reservoirs", s1: "Inflow forecasts for hydropower and small hydro plants, reservoir operation and flow regulation studies.",
    s2_t: "Water supply and sanitation", s2: "Water security at intakes, drought alerts and source-water planning.",
    s3_t: "Agribusiness and irrigation", s3: "Water availability through the season, abstraction permits and irrigation planning.",
    s4_t: "Civil defence and municipalities", s4: "Flood alerts days in advance and support for responding to extreme events.",
    s5_t: "Consultancies and engineering", s5: "Streamflow series and hydrology reports for water permits, flow regulation, licensing and design.",
    s6_t: "Mining and industry", s6: "Dam and intake management, water balance and flood risk for operations.",
    s7_t: "Insurance and finance", s7: "Flood and drought risk, climate scenarios to 2100 and data for ESG and rural credit.",
    s8_t: "Water agencies and basin committees", s8: "Water availability on reaches without gauges, support for permits and basin plans.",
    hero_eyebrow: "We are Brazil's first AI for rivers",
    hero_title: "We measure and forecast <span>Brazil's rivers</span>",
    hero_text: "Pick any point on a river. Onsight AI delineates the catchment, assembles its rainfall, temperature and evaporation history, and runs AI streamflow forecasts for tomorrow, the week, the season and the year, even where there is no gauging station. It also reconstructs past streamflow, projects scenarios to 2100 and produces hydrology reports for any point in Brazil.",
    cta_contact: "Get in touch", cta_demo: "Watch the demo",
    hero_caption: "Version 1 walkthrough: sign in, explore gauges and delineate a new catchment from a point on a river.",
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
    op_title: "Operational streamflow modelling", op_text: "Every day, automatically, for any point on a river in Brazil.",
    op1_b: "Collect", op1: "Rain measured by satellite and rain gauges, global weather forecasts, ANA gauging stations and climate scenarios.",
    op2_b: "Prepare", op2: "We delineate the catchment of the point and average every input over it, with bias correction.",
    op3_b: "AI", op3: "Models trained on decades of data from hundreds of Brazilian catchments turn rain into streamflow.",
    op4_b: "Run every day", op4: "A new forecast every day, re-run when better data arrive and checked against measured flow.",
    op5_b: "Deliver", op5: "Platform, alerts, API and reports, with uncertainty ranges and probabilities.",
    t1_s: "within hours", t1_b: "Today's forecast", t1: "with the fastest data and the weather forecast",
    t2_s: "1 to 5 days", t2_b: "Re-run", t2: "with better-quality consolidated rain",
    t3_s: "months", t3_b: "Consolidated", t3: "with Brazil's reference climate dataset",
    t4_s: "always", t4_b: "Verified", t4: "against flow measured at ANA stations",
    md_title: "The models", md_text: "Each product uses the engine that suits it best. All are ensembles of six independently trained models, so the uncertainty is real and not a guess.",
    e1_b: "Neural AI", e1: "The most skilful probabilistic forecast: the full range of possible flows and the chance of each level.",
    e2_b: "AI + physics", e2: "A hybrid model: the AI tunes a hydrological model and shows soil moisture, storages and recession.",
    e3_b: "Water balance", e3: "AI that conserves mass: water in = water out + storage, ideal for droughts and the long range.",
    e4_b: "River network", e4: "Links catchments along the drainage network, for large rivers and backwater effects.",
    md_note: "Trained only on published data (CAMELS-BR and CABra) and adaptable to each client's gauges and reservoirs.",
    addons: "Also available: <b>Flow API</b> (API and FEWS integration), <b>Flow Custom</b> (the AI tuned to your gauges and reservoirs) and <b>Flow History</b> (historical simulation, return periods, flood and drought indices).",
    st_flow: "In final testing", st_soon: "Coming soon", st_soon2: "Coming soon", st_soon3: "Coming soon",
    st_iara: "Coming soon",
    ia_title: "Meet Iara, the AI assistant that watches your rivers",
    ia_text: "You do not need to open the platform every day. Iara follows your sites after every forecast and only writes when something matters, on the channel you already use.",
    ch_sub: "Onsight AI · online",
    ch1: "Hi, I'm Iara from Onsight AI. 👋 At <b>Campo Bom</b>, the chance of passing the alert level in the next 3 days rose from 10 % to <b>35 %</b>. Likely peak on 2 May.",
    ch2: "Reason: 120 mm of rain forecast for Thursday, on soil that is already wet. Shall I send the PDF report?",
    ch3: "Yes, and let me know if it goes above 50 %.",
    ch4: "Done ✅ Report sent and a 50 % alert set.",
    ch_note: "Illustrative example",
    ia1_b: "Watches", ia1: "Every site after each forecast: alert thresholds, floods, low flows, reservoirs and cameras.",
    ia2_b: "Tells you only what changed", ia2: "With the chance, the likely peak day and the reason.",
    ia3_b: "Answers questions", ia3: "“How is the Taquari today?” “What is the chance of a flood next week?”",
    ia4_b: "Explains", ia4: "Why the forecast changed, with daily or weekly briefs.",
    ia5_b: "Acts with your permission", ia5: "Acknowledges alerts, adjusts thresholds, adds sites and schedules reports.",
    ia_safe: "Every number comes from our forecasting engine and is never made up by the AI. Critical alerts are also sent by SMS and e-mail, and Iara supports, never replaces, official warnings from civil defence, CEMADEN and ANA.",
    rp_eyebrow: "From the past to 2100", rp_title: "The history and future of any river in Brazil",
    rp_text: "Our AI reconstructs daily streamflow at any point on a river, even where there has never been a gauge, from 1980 to today, and projects climate scenarios to 2100. From this we produce complete hydrology reports for any point in Brazil.",
    r1_t: "Historical reconstruction", r1: "Daily streamflow series for any river, with an uncertainty band, filling gaps and ungauged sites.",
    r2_y: "to 2100", r2_t: "Climate scenarios", r2: "How streamflow may change over the coming decades, with annual means, trends and uncertainty ranges.",
    r3_y: "any point", r3_t: "Hydrology reports", r3: "Flow duration curve, reference flows (Q90, Q95, Q7,10), floods by return period, droughts and water balance, ready for water permits, flow regulation studies, projects and licensing.",
    cs_eyebrow: "Cases · Rio Grande do Sul floods, 2024",
    cs_title: "What if our AI had been running before the flood?",
    cs_text: "We rebuilt, day by day, what the Onsight AI would have forecast for six catchments in Rio Grande do Sul in April and May 2024, using each day only the information that existed at that moment: CPC measured rain, ANA telemetric rain gauges and the weather forecast for the next 10 days.",
    cs1: "chance of passing the all-time record at Campo Bom already on 26 April, seven days before the peak",
    cs2_b: "5 of 6", cs2: "catchments with the observed peak inside the AI's 80 % range",
    cs3_b: "±2 days", cs3: "maximum error in the peak date (forecast issued on 28 April)",
    cs4_b: "3 of 3", cs4: "catchments that did not break the record got a low chance, as they should",
    cg1: "Campo Bom (Sinos River): 53 % to 64 % chance of a record; peak forecast for 2 May, observed on 3 May.",
    cg1_alt: "Campo Bom: AI forecast issued on 28 April and chance of passing the record",
    cg2: "Dona Francisca (Jacuí, 14,000 km²): the chance rose from 26 % to 60 % with each new forecast.",
    cg2_alt: "Dona Francisca: AI forecast and chance of passing the record",
    cg3: "Barca do Caí (Caí River): up to 39 % chance of a record before the peak.",
    cg3_alt: "Barca do Caí: AI forecast and chance of passing the record",
    cg4: "Summary of the six catchments: chance of a record by issue date and peak error.",
    cg4_alt: "Summary of the six catchments",
    cs_p1: "<b>Where the AI still errs:</b> in three catchments the peak flow was underestimated. On the lower Sinos (São Leopoldo), the river was backed up by the high Guaíba level, an effect the AI does not yet represent. The next step is coupling routing models on the large rivers.",
    cs_p2: "<b>Why it matters:</b> the AI delivers a probability, not a single number. Knowing there is a “60 % chance of passing the record” gives civil defence, utilities and insurers days of lead time to act.",
    cs_pdf: "See all six catchments (PDF, in Portuguese) →",
    cs_note: "Reconstruction with real 2024 data. Limitations: no satellite rain for the most recent days; weather forecast from ensemble statistics; peak and date ranges estimated from the AI's daily ranges in the three rain scenarios. The final models are in training. Data: CPC/NOAA, ANA (telemetric network), Google WeatherNext 3 via dynamical.org (CC BY 4.0).",
    c2_title: "The same flood in 27 Guaíba catchments",
    c2_text: "With a model that never saw the years 2010 to 2024 and the observed rain, the AI rebuilt the flood in the Taquari-Antas, Caí, Sinos and Jacuí catchments.",
    c21_b: "13 of 15", c21: "gauges with the observed peak inside the 90 % range",
    c22_b: "48 % vs 14 %", c22: "chance of a 10-year flood where it happened, against where it did not",
    c23_b: "7 stations", c23: "failed during the flood; there the AI gave the only estimate",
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
