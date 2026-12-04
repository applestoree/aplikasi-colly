import { escapeHtml, card } from "./shared.js";

export function renderVideoPlaceholder(config) {
  return card('<div class="video-placeholder" role="img" aria-label="Placeholder video: ' + escapeHtml(config.title) + '">' +
    '<span class="video-icon" aria-hidden="true">▷</span><strong>' + escapeHtml(config.title) + '</strong>' +
    '<span>' + escapeHtml(config.status) + '</span><span class="meta">Sumber: ' +
    (config.source_required ? "wajib diverifikasi" : "tidak ditentukan") + ' · ' +
    escapeHtml(config.aspect_ratio || "16:9") + '</span></div>');
}

export function renderStatusCard(config) {
  return card('<p class="eyebrow">Referensi contoh</p><div class="status-reference">' +
    escapeHtml(config.reference) + '</div><span class="status-pill">' +
    escapeHtml(config.status) + '</span>');
}

export function renderRoleSwitcher(config) {
  return card('<p class="eyebrow">Kontrol peran nonaktif</p><div class="role-options" aria-disabled="true">' +
    (config.options || []).map(option => '<span class="role-option" aria-disabled="true">' +
      escapeHtml(option) + '</span>').join("") + '</div><p class="meta">' +
    escapeHtml(config.note || "Kontrol hanya contoh visual dan tidak memberikan akses.") + '</p>');
}

export function renderInformationLink(config) {
  return '<a class="route-link" href="#' + escapeHtml(config.target) + '">' +
    '<span>' + escapeHtml(config.label) + '</span><span class="route-arrow" aria-hidden="true">›</span></a>';
}
