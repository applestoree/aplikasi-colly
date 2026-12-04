import { escapeHtml, card, demoLabel } from "./shared.js";
import { renderEmptyState } from "./states.js";
export function renderSummaryCards(config) {
  const items = config.items || [];
  if (!items.length) return renderEmptyState({ title: "Belum ada ringkasan", description: "Data contoh belum dikonfigurasi." });
  return '<section class="summary-grid">' + items.map(item => '<article class="summary-card"><span class="summary-label">' + escapeHtml(item.label) + '</span><strong class="summary-value">' + escapeHtml(item.value) + '</strong>' + demoLabel(item.demo_label) + '</article>').join("") + '</section>';
}
export function renderTransactionList(config) {
  const items = config.items || [];
  if (!items.length) return renderEmptyState({ title: "Belum ada transaksi contoh", description: "Daftar ini hanya menampilkan data simulasi." });
  return card('<h2>' + escapeHtml(config.title) + '</h2><div class="transaction-list">' + items.map(item => '<article class="transaction-item"><div class="transaction-main"><div class="transaction-title">' + escapeHtml(item.name) + '</div><p class="meta">' + escapeHtml(item.method) + ' · ' + escapeHtml(item.reference) + '</p></div><div class="transaction-meta"><strong>' + escapeHtml(item.amount) + '</strong><p class="meta">' + escapeHtml(item.status) + '</p>' + demoLabel(item.label) + '</div></article>').join("") + '</div>');
}
export function renderFormPreview(config) {
  return card('<p class="eyebrow">Preview nonaktif</p>' + (config.fields || []).map(field => '<div class="preview-field"><span class="preview-label">' + escapeHtml(field.label) + '</span><div class="preview-value" aria-disabled="true">' + escapeHtml(field.value) + '</div></div>').join("") + '<p class="meta">Semua kolom hanya tampilan baca. Tidak ada input atau pengiriman data.</p>');
}
export function renderReviewCards(config) {
  const items = config.items || [];
  if (!items.length) return renderEmptyState({ title: "Belum ada contoh ulasan", description: "Placeholder ulasan belum dikonfigurasi." });
  return items.map(item => card('<div class="review-card"><div><strong>' + escapeHtml(item.display_name) + '</strong><p class="meta">Placeholder desain</p></div><span class="meta">' + (item.rating == null ? "Rating tidak ditampilkan" : "Rating contoh: " + escapeHtml(item.rating)) + '</span><p class="review-quote">' + escapeHtml(item.quote) + '</p>' + demoLabel(item.label) + '</div>')).join("");
}
