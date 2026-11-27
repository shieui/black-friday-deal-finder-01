// main.js — wiring only: search, filters, sorting, hash routing, and the
// stats strip. Rendering lives in views.js, data in data.js.

import { DEALS, CATEGORIES, STORES, discountOf, savingOf } from "./data.js";
import { dealListHtml, dealDetailHtml, statsHtml } from "./views.js";

const listEl = document.getElementById("deal-list");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("filter-category");
const storeEl = document.getElementById("filter-store");
const discountEl = document.getElementById("filter-discount");
const sortEl = document.getElementById("sort");
const statsEl = document.getElementById("stats");
const detailEl = document.getElementById("deal-detail");
const listViewEl = document.getElementById("list-view");

function fillOptions(el, values, label) {
  const first = document.createElement("option");
  first.value = "";
  first.textContent = label;
  el.appendChild(first);
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    el.appendChild(opt);
  }
}

fillOptions(categoryEl, CATEGORIES, "All categories");
fillOptions(storeEl, STORES, "All stores");
statsEl.innerHTML = statsHtml();

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

function currentDeals() {
  const q = searchEl.value.trim().toLowerCase();
  const cat = categoryEl.value;
  const store = storeEl.value;
  const minPct = Number(discountEl.value) || 0;
  let out = DEALS.filter((d) => {
    if (cat && d.category !== cat) return false;
    if (store && d.store !== store) return false;
    if (discountOf(d) < minPct) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    return true;
  });
  const sort = sortEl.value;
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    price: (a, b) => a.sale - b.sale,
    verdict: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a),
  };
  out = out.slice().sort(by[sort] || by.discount);
  return out;
}

function renderList() {
  const deals = currentDeals();
  listEl.innerHTML = dealListHtml(deals);
  countEl.textContent =
    deals.length + " of " + DEALS.length + " deals" +
    (deals.length === DEALS.length ? "" : " match");
}

function renderRoute() {
  const hash = window.location.hash || "";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    if (deal) {
      listViewEl.hidden = true;
      detailEl.hidden = false;
      detailEl.innerHTML = dealDetailHtml(deal);
      window.scrollTo(0, 0);
      return;
    }
  }
  detailEl.hidden = true;
  listViewEl.hidden = false;
  renderList();
}

for (const el of [searchEl, categoryEl, storeEl, discountEl, sortEl]) {
  el.addEventListener("input", renderList);
  el.addEventListener("change", renderList);
}
window.addEventListener("hashchange", renderRoute);

document.getElementById("clear-filters").addEventListener("click", () => {
  searchEl.value = "";
  categoryEl.value = "";
  storeEl.value = "";
  discountEl.value = "0";
  sortEl.value = "discount";
  renderList();
});

renderRoute();
