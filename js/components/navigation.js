import { escapeHtml } from "./shared.js";
const icons = { home: "⌂", "layout-dashboard": "▦", info: "ⓘ", activity: "◷" };
function isActiveRoute(itemRoute, currentPath) {
  if (itemRoute === "/") return currentPath === "/";
  return currentPath === itemRoute || currentPath.startsWith(itemRoute + "/");
}
export function renderNavigation(items, path) {
  return '<nav class="bottom-navigation" aria-label="Navigasi utama">' +
    items.map(item => {
      const active = isActiveRoute(item.route, path);
      return '<a class="nav-link" href="#' + escapeHtml(item.route) + '"' +
        (active ? ' aria-current="page"' : "") + '>' +
        '<span class="nav-icon" aria-hidden="true">' + (icons[item.icon] || "•") + '</span>' +
        '<span>' + escapeHtml(item.label) + '</span></a>';
    }).join("") + '</nav>';
}
