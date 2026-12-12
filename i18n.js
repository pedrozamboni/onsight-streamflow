// Language switch: Portuguese is the page's built-in text; English lives here.
// The choice comes from ?lang=pt|en, then the saved preference, then Portuguese.
(function () {
  const EN = {
    nav_platform: "Platform", nav_forecasts: "Forecasts", nav_camera: "Camera gauge", nav_contact: "Contact",
    hero_eyebrow: "Version 1 · now in development",
    hero_title: "From any river outlet to <span>forecasts you can act on</span>",
    hero_text: "Pick a point on a river. Streamflow delineates the catchment, assembles its rainfall, temperature and evaporation history, and runs AI forecasts for the days, months and decades ahead.",
    cta_contact: "Get in touch", cta_demo: "Watch the demo",
    hero_caption: "Product walkthrough: sign in, explore gauges, delineate a new site and run the demo forecasts.",
    stat1: "benchmark gauges with published catchments",
    stat2: "forecast horizons, from 7 days to 2100",
    stat3_b: "1 click", stat3: "to delineate a new catchment from any outlet",
    stat4_b: "Daily", stat4: "data updates, with hourly support on the way",
    plat_eyebrow: "The platform", plat_title: "Everything about a river, in one place",
    f1_title: "Explore benchmark catchments",
    f1_text: "Browse more than a thousand gauged river basins from the CAMELS-BR and CABra benchmark datasets. Each one opens with its boundary, its climate and streamflow series, and its catchment attributes, ready to compare with our own data archive.",
    f1_alt: "Map of benchmark gauges with the gauge list",
    f2_title: "Delineate any outlet",
    f2_text: "Click the map or type coordinates. Streamflow traces the catchment upstream on global hydrography, snaps to the river network and extracts precipitation, temperature and evapotranspiration averaged over the basin, kept up to date every day.",
    f2_alt: "A newly delineated catchment with its climate series",
    fc_eyebrow: "Forecasts", fc_title: "AI streamflow forecasts with honest uncertainty",
    fc_text: "Our LSTM models are trained across hundreds of catchments, so they can forecast rivers that have never been gauged. Every forecast comes with its uncertainty band.",
    h1_b: "7 days", h1: "Short-range daily flows with 90 % and 95 % bands",
    h2_b: "3 months", h2: "Sub-seasonal daily outlook",
    h3_b: "6 months", h3: "Seasonal monthly means against climatology",
    h4_b: "To 2100", h4: "Climate projections as annual means and long-term trends",
    s1: "Short-range forecast", s1_alt: "7-day forecast with uncertainty bands",
    s2: "Climate projection", s2_alt: "Streamflow projection to 2100",
    fc_note: "The forecasts shown are illustrative outputs from demonstration models. Our team is integrating the trained LSTM models into the platform now.",
    cam_eyebrow: "Coming soon", cam_title: "Stereo-camera river gauge",
    cam_text: "We are building a stereo camera that measures river level and discharge from images, without sensors in the water. Its readings and photos will appear next to each catchment in the platform, giving the forecasts live observations to learn from.",
    cam_card: "Level · Discharge · Images",
    rm_eyebrow: "Roadmap", rm_title: "What comes next",
    rm1_b: "Trained LSTM models", rm1: "Replacing the demo models with our trained forecasting models.",
    rm2_b: "Camera gauge integration", rm2: "Live river level and discharge from the stereo camera.",
    rm3_b: "Germany, hourly and daily", rm3: "Extending coverage beyond South America, with hourly data.",
    ct_title: "Talk to us",
    ct_text: "Interested in forecasts for your river, a pilot with the camera gauge, or working together? We'd like to hear from you.",
    ct_linkedin: "Follow us on LinkedIn",
    foot: "Benchmark data: CAMELS-BR and CABra. Map data: Esri, HERE, Garmin, © OpenStreetMap contributors.",
    stat_count: "1,025",
  };

  const PT = {};
  const texts = document.querySelectorAll("[data-i18n]");
  const alts = document.querySelectorAll("[data-i18n-alt]");
  texts.forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
  alts.forEach(el => { PT[el.dataset.i18nAlt] = el.alt; });
  const count = document.querySelector(".stats b");
  PT.stat_count = count.textContent;

  function apply(lang) {
    const d = lang === "en" ? EN : PT;
    texts.forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    alts.forEach(el => { const v = d[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
    count.textContent = d.stat_count;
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
  const lang = q === "en" || q === "pt" ? q : saved === "en" ? "en" : "pt";
  apply(lang);
})();
