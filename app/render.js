// render.js — turns deal data into HTML strings. No event wiring here;
// main.js attaches listeners after inserting the markup.

import { discountPct, savings, money, checkLabel } from "./filters.js";
import { CHECKED_AT, SIGNAL_LABELS } from "./deals.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function verdictChip(deal) {
  return `<span class="chip chip-${deal.signal}">${esc(SIGNAL_LABELS[deal.signal])}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      ${verdictChip(deal)}
    </div>
    <h3><a href="#/deal/${esc(deal.id)}">${esc(deal.name)}</a></h3>
    <div class="prices">
      <span class="sale">${money(deal.price)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save">Save ${money(savings(deal))}</p>
    <p class="note">${esc(deal.note)}</p>
    <div class="card-foot">
      <a class="go" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <span class="checked">Checked ${checkLabel(CHECKED_AT)}</span>
    </div>
  </article>`;
}

export function dealList(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or picking a wider discount band.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function dealDetail(deal, categoryLabel) {
  const pct = discountPct(deal);
  return `<article class="detail">
    <p class="crumb"><a href="#/">← All deals</a></p>
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(categoryLabel)}</span>
      ${verdictChip(deal)}
    </div>
    <h2>${esc(deal.name)}</h2>
    <div class="prices big">
      <span class="sale">${money(deal.price)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save big">You save ${money(savings(deal))} off the usual price.</p>
    <h3>Is it really a deal?</h3>
    <p>${esc(deal.note)}</p>
    <h3>How this price was checked</h3>
    <p>Price read on ${checkLabel(CHECKED_AT)} from ${esc(deal.source)}. Prices move fast on Black Friday — click through to the store to confirm before you buy.</p>
    <p class="source">Source: ${esc(deal.source)}</p>
    <a class="go big" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>`;
}
