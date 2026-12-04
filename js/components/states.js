import { escapeHtml } from "./shared.js";
export function renderLoadingState(config = {}) {
  const title = config.title || "Memuat tampilan demo";
  const description = config.description || "Menyiapkan komponen simulasi.";
  const type = config.type === "skeleton" ? "skeleton" : "spinner";
  const indicator = type === "skeleton" ? '<span class="state-skeleton" aria-hidden="true"></span>' : '<span class="spinner" aria-hidden="true"></span>';
  return '<section class="state-panel" role="status" aria-live="polite">' + indicator + '<h2>' + escapeHtml(title) + '</h2><p>' + escapeHtml(description) + '</p></section>';
}
export function renderEmptyState(config = {}) {
  return '<section class="state-panel" role="status"><h2>' + escapeHtml(config.title || "Belum ada data contoh") + '</h2><p>' + escapeHtml(config.description || "Data contoh belum dikonfigurasi.") + '</p></section>';
}
export function renderErrorState(config = {}) {
  return '<section class="state-panel" role="alert"><h2>' + escapeHtml(config.title || "Terjadi kesalahan") + '</h2><p>' + escapeHtml(config.description || "Tampilan demo tidak dapat dimuat.") + '</p><a class="secondary-button" href="#/">Kembali ke Beranda</a></section>';
}
