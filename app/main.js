// main.js — wires the finder together: filter state, hash routing, rendering.
// Depends on deals.js (data), filters.js (math + filtering) and render.js (HTML).

import { DEALS, CATEGORIES, STORES, CHECKED_AT, SIGNAL_BLURBS } from "./deals.js";
import { applyFilters, discountPct, savings, money, checkLabel, DISCOUNT_FILTERS, SORTS } from "./filters.js";
import { dealList, dealDetail } from "./render.js";

const state = { q: "", category: "all", store: "all", discount: "any", sort: "discount" };

const $ = (sel) => document.querySelector(sel);

function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function buildFilterBar() {
  const catBtns = [{ id: "all", label: "All categories" }]
    .concat(CATEGORIES)
    .map((c) => `<button type="button" data-cat="${c.id}">${c.label}</button>`)
    .join("");
  const storeBtns = [{ id: "all", label: "All stores" }]
    .concat(STORES.map((s) => ({ id: s, label: s })))
    .map((s) => `<button type="button" data-store="${s.id}">${s.label}</button>`)
    .join("");
  const discBtns = DISCOUNT_FILTERS.map(
    (d) => `<button type="button" data-disc="${d.id}">${d.label}</button>`
  ).join("");
  const sortOpts = SORTS.map(
    (s) => `<option value="${s.id}">${s.label}</option>`
  ).join("");
  return `
    <label class="search"><span class="sr">Search deals</span>
      <input id="q" type="search" placeholder="Search air fryer, Dyson, Keurig…" value="" autocomplete="off">
    </label>
    <div class="chips" id="cats" aria-label="Category">${catBtns}</div>
    <div class="chips" id="stores" aria-label="Store">${storeBtns}</div>
    <div class="chips" id="discs" aria-label="Discount">${discBtns}</div>
    <label class="sort">Sort by
      <select id="sort">${sortOpts}</select>
    </label>`;
}

function renderStats(filtered) {
  const newLows = DEALS.filter((d) => d.signal === "new-low").length;
  const totalSaved = DEALS.reduce((a, d) => a + savings(d), 0);
  const best = DEALS.reduce((a, d) => (discountPct(d) > discountPct(a) ? d : a), DEALS[0]);
  $("#stats").innerHTML = `
    <div class="stat"><b>${DEALS.length}</b><span>verified deals</span></div>
    <div class="stat"><b>${newLows}</b><span>new lows</span></div>
    <div class="stat"><b>${money(totalSaved)}</b><span>total savings if you bought one of each</span></div>
    <div class="stat"><b>−${discountPct(best)}%</b><span>deepest cut: ${best.name}</span></div>
    <div class="stat"><b>${filtered.length}</b><span>showing now</span></div>`;
}

function renderList() {
  const filtered = applyFilters(DEALS, state);
  $("#results").innerHTML = dealList(filtered);
  renderStats(filtered);
  syncChips();
}

function syncChips() {
  const mark = (root, attr, val) => {
    document.querySelectorAll(`#${root} [data-${attr}]`).forEach((b) => {
      b.classList.toggle("on", b.dataset[attr] === val);
    });
  };
  mark("cats", "cat", state.category);
  mark("stores", "store", state.store);
  mark("discs", "disc", state.discount);
  const sort = $("#sort");
  if (sort) sort.value = state.sort;
}

function route() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    if (deal) {
      $("#results").innerHTML = dealDetail(deal, categoryLabel(deal.category));
      $("#filters").style.display = "none";
      $("#stats").style.display = "none";
      window.scrollTo(0, 0);
      document.title = `${deal.name} — Hearth Black Friday Finder`;
      return;
    }
  }
  $("#filters").style.display = "";
  $("#stats").style.display = "";
  document.title = "Hearth — Black Friday Home & Kitchen Deal Finder";
  renderList();
}

function init() {
  $("#filters").innerHTML = buildFilterBar();
  $("#checked-line").textContent = `All ${DEALS.length} prices checked ${checkLabel(CHECKED_AT)} — each deal links to the product at its store.`;

  $("#q").addEventListener("input", (e) => {
    state.q = e.target.value;
    renderList();
  });
  $("#cats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (b) { state.category = b.dataset.cat; renderList(); }
  });
  $("#stores").addEventListener("click", (e) => {
    const b = e.target.closest("[data-store]");
    if (b) { state.store = b.dataset.store; renderList(); }
  });
  $("#discs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-disc]");
    if (b) { state.discount = b.dataset.disc; renderList(); }
  });
  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });

  window.addEventListener("hashchange", route);
  route();
  window.__shotReady = true;
}

document.addEventListener("DOMContentLoaded", init);
