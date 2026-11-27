// filters.js — pure deal math and filtering. No DOM here, so the same
// functions can be tested from node and reused by render.js.

// Discount percent, rounded to a whole number, computed from the two prices
// so it can never disagree with them.
export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.usual) * 100);
}

export function savings(deal) {
  return Math.round((deal.usual - deal.price) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// Short, human check time: "Nov 27, 2026, 09:30 UTC".
export function checkLabel(iso) {
  const d = new Date(iso);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${hh}:${mm} UTC`;
}

// Discount bands offered by the filter bar.
export const DISCOUNT_FILTERS = [
  { id: "any", label: "Any discount" },
  { id: "40", label: "40% off or more" },
  { id: "30", label: "30% off or more" },
  { id: "under100", label: "Under $100" },
  { id: "newlow", label: "New lows only" },
];

export const SORTS = [
  { id: "discount", label: "Biggest discount" },
  { id: "savings", label: "Biggest saving ($)" },
  { id: "price", label: "Lowest price" },
  { id: "verdict", label: "Best verdict first" },
];

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2 };

// Apply search text + category + store + discount band, then sort.
// state: { q, category, store, discount, sort } — all optional.
export function applyFilters(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category && state.category !== "all" && d.category !== state.category) return false;
    if (state.store && state.store !== "all" && d.store !== state.store) return false;
    if (state.discount === "40" && discountPct(d) < 40) return false;
    if (state.discount === "30" && discountPct(d) < 30) return false;
    if (state.discount === "under100" && d.price >= 100) return false;
    if (state.discount === "newlow" && d.signal !== "new-low") return false;
    if (q) {
      const hay = `${d.name} ${d.brand} ${d.store} ${d.category}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });

  const sort = state.sort || "discount";
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a),
    savings: (a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a),
    price: (a, b) => a.price - b.price || discountPct(b) - discountPct(a),
    verdict: (a, b) => VERDICT_RANK[a.signal] - VERDICT_RANK[b.signal] || discountPct(b) - discountPct(a),
  };
  return out.sort(by[sort] || by.discount);
}

export function countByCategory(deals) {
  const counts = {};
  for (const d of deals) counts[d.category] = (counts[d.category] || 0) + 1;
  return counts;
}
