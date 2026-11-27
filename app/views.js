// views.js — turns deal records into HTML. One job: rendering, no state,
// no event wiring (that lives in main.js).

import { DEALS, VERDICT_LABELS, discountOf, savingOf } from "./data.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function verdictClass(v) {
  return "verdict-" + v;
}

export function checkedLabel() {
  return "Checked Nov 27, 2026, 09:50 UTC";
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// One deal card for the list view. Everything a shopper needs to judge the
// deal is on the card: prices, discount, saving, verdict, store, check time.
export function dealCard(deal) {
  const pct = discountOf(deal);
  const save = savingOf(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="discount-badge">-' + pct + '%</span>' +
    '<span class="verdict ' + verdictClass(deal.verdict) + '">' + VERDICT_LABELS[deal.verdict] + '</span></div>' +
    '<h3 class="card-name">' + escapeHtml(deal.name) + '</h3>' +
    '<p class="card-meta"><span class="store">' + escapeHtml(deal.store) + '</span> · ' +
    escapeHtml(deal.category) + '</p>' +
    '<p class="card-prices"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual">' + money(deal.usual) + '</span> ' +
    '<span class="saving">save ' + money(save) + '</span></p>' +
    '<p class="card-verdict-note">' + escapeHtml(deal.verdictNote) + '</p>' +
    '<p class="card-checked">Checked Nov 27, 2026, 09:50 UTC · ' +
    '<a class="source-link" href="' + escapeHtml(deal.sourceUrl) + '" target="_blank" rel="noopener">Source: ' +
    escapeHtml(deal.source) + '</a></p>' +
    '<div class="card-actions">' +
    '<a class="btn store-btn" href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">Shop at ' +
    escapeHtml(deal.store) + ' →</a>' +
    '<a class="btn ghost-btn" href="#/deal/' + deal.id + '">Details</a>' +
    '</div></article>'
  );
}

export function dealListHtml(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deals match. Try clearing a filter or searching for something else.</p>';
  }
  return deals.map(dealCard).join("\n");
}

// Full detail view for one deal, reached from #/deal/<id>.
export function dealDetailHtml(deal) {
  const pct = discountOf(deal);
  const save = savingOf(deal);
  return (
    '<article class="detail">' +
    '<p class="back"><a href="#/">← Back to all deals</a></p>' +
    '<div class="detail-head"><span class="discount-badge big">-' + pct + '%</span>' +
    '<span class="verdict ' + verdictClass(deal.verdict) + '">' + VERDICT_LABELS[deal.verdict] + '</span></div>' +
    '<h2 class="detail-name">' + escapeHtml(deal.name) + '</h2>' +
    '<p class="detail-meta">' + escapeHtml(deal.store) + ' · ' + escapeHtml(deal.category) + '</p>' +
    '<p class="detail-prices"><span class="sale big">' + money(deal.sale) + '</span> ' +
    '<span class="usual big">' + money(deal.usual) + '</span></p>' +
    '<p class="detail-saving">You save ' + money(save) + ' (' + pct + '% off the usual price).</p>' +
    '<h3>Is it really a deal?</h3>' +
    '<p class="detail-note">' + escapeHtml(deal.verdictNote) + '</p>' +
    '<h3>Price check</h3>' +
    '<dl class="check-list">' +
    '<dt>Checked</dt><dd>November 27, 2026, 09:50 UTC (Black Friday)</dd>' +
    '<dt>Where read</dt><dd><a href="' + escapeHtml(deal.sourceUrl) + '" target="_blank" rel="noopener">' +
    escapeHtml(deal.source) + '</a></dd>' +
    '<dt>Store</dt><dd>' + escapeHtml(deal.store) + '</dd>' +
    '</dl>' +
    '<div class="detail-actions">' +
    '<a class="btn store-btn" href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">Shop at ' +
    escapeHtml(deal.store) + ' →</a>' +
    '<a class="btn ghost-btn" href="#/">Back to all deals</a>' +
    '</div></article>'
  );
}

// Header strip: how many deals, how much they save in total, best discount.
export function statsHtml() {
  const totalSaving = DEALS.reduce((sum, d) => sum + savingOf(d), 0);
  const best = DEALS.reduce((a, b) => (discountOf(b) > discountOf(a) ? b : a), DEALS[0]);
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  return (
    '<div class="stat"><strong>' + DEALS.length + '</strong><span>verified deals</span></div>' +
    '<div class="stat"><strong>' + money(totalSaving) + '</strong><span>total savings</span></div>' +
    '<div class="stat"><strong>-' + discountOf(best) + '%</strong><span>biggest discount</span></div>' +
    '<div class="stat"><strong>' + newLows + '</strong><span>new lows</span></div>'
  );
}
