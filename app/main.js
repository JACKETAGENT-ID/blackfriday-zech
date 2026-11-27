// Hearth wiring: reads the controls, keeps the filter state, re-renders.
// Presets can come from the URL (?q=, ?category=, ?store=, ?min=, ?signal=,
// ?sort=) so a shared link opens the finder already filtered.
import { DEALS, CHECKED_LABEL, CHECKED_AT } from "./deals.js";
import { applyFilters, renderGrid, pctOff, saved, money } from "./render.js";

const $ = (id) => document.getElementById(id);

function readState() {
  return {
    q: $("q").value,
    category: $("category").value,
    store: $("store").value,
    minPct: Number($("minpct").value),
    signal: $("signal").value,
    sort: $("sort").value,
  };
}

function refresh() {
  const list = applyFilters(readState());
  renderGrid(list, $("grid"), $("count"));
}

function presetFromUrl() {
  const p = new URLSearchParams(location.search);
  const set = (id, key) => {
    const v = p.get(key);
    if (v !== null) $(id).value = v;
  };
  set("q", "q");
  set("category", "category");
  set("store", "store");
  set("minpct", "min");
  set("signal", "signal");
  set("sort", "sort");
}

function fillStats() {
  const best = DEALS.slice().sort((a, b) => pctOff(b) - pctOff(a))[0];
  const newLows = DEALS.filter((d) => d.signal === "NEW LOW").length;
  const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
  $("stat-deals").textContent = DEALS.length + " deals";
  $("stat-new").textContent = newLows + " new lows";
  $("stat-best").textContent = "up to " + pctOff(best) + "% off";
  $("stat-saved").textContent = money(totalSaved) + " total savings";
  $("checked-line").textContent =
    "Every price " + CHECKED_LABEL.toLowerCase() + " · Black Friday sale runs through 30 Nov 2026";
}

presetFromUrl();
fillStats();
for (const id of ["q", "category", "store", "minpct", "signal", "sort"]) {
  $(id).addEventListener("input", refresh);
  $(id).addEventListener("change", refresh);
}
$("reset").addEventListener("click", () => {
  $("q").value = "";
  $("category").value = "All";
  $("store").value = "All";
  $("minpct").value = "0";
  $("signal").value = "All";
  $("sort").value = "pct";
  refresh();
});
refresh();
