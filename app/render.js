// Hearth render: turns the deal list into cards and applies the shopper's
// search, filters and sort. No network calls — everything comes from deals.js.
import { DEALS, CHECKED_LABEL } from "./deals.js";

export function pctOff(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function saved(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

const SIGNAL_CLASS = {
  "NEW LOW": "sig-new",
  "STRONG DEAL": "sig-strong",
  ROUTINE: "sig-routine",
  INFLATED: "sig-inflated",
};

export function dealCard(deal) {
  const pct = pctOff(deal);
  const el = document.createElement("article");
  el.className = "card";
  el.dataset.store = deal.store;
  el.dataset.category = deal.category;
  el.innerHTML =
    '<div class="card-top">' +
    '<span class="store">' + deal.store + "</span>" +
    '<span class="signal ' + SIGNAL_CLASS[deal.signal] + '">' + deal.signal + "</span>" +
    "</div>" +
    '<h3 class="name">' + deal.name + "</h3>" +
    '<p class="meta">' + deal.brand + " · " + deal.category + "</p>" +
    '<p class="prices"><span class="sale">' + money(deal.sale) + "</span> " +
    '<span class="usual">' + money(deal.usual) + "</span> " +
    '<span class="off">−' + pct + "%</span></p>" +
    '<p class="save">You save ' + money(saved(deal)) + "</p>" +
    '<p class="evidence">' + deal.evidence + "</p>" +
    '<p class="checked">' + CHECKED_LABEL + "<br>Source: " + deal.source + "</p>" +
    '<a class="go" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + " →</a>";
  return el;
}

export function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (pctOff(d) < state.minPct) return false;
    if (state.signal !== "All" && d.signal !== state.signal) return false;
    if (q && (d.name + " " + d.brand + " " + d.store).toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  if (state.sort === "pct") list.sort((a, b) => pctOff(b) - pctOff(a));
  else if (state.sort === "saved") list.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "low") list.sort((a, b) => a.sale - b.sale);
  else if (state.sort === "high") list.sort((a, b) => b.sale - a.sale);
  return list;
}

export function renderGrid(list, grid, countEl) {
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">No deals match those filters — try widening the search.</p>';
  } else {
    for (const deal of list) grid.appendChild(dealCard(deal));
  }
  countEl.textContent =
    list.length + (list.length === 1 ? " deal" : " deals") + " shown";
}
