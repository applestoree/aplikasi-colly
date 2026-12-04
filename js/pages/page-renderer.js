import { componentRenderers, renderDemoBanner, renderErrorState } from "../components/index.js";
import { renderNavigation } from "../components/navigation.js";
export function renderScreen(spec, id, path) {
  const screen = spec.screens.find(item => item.id === id);
  if (!screen) return renderErrorState({ title: "Halaman tidak tersedia", description: "Screen tidak ditemukan dalam wireframe." });
  const banner = screen.components.find(component => component.type === "demo_banner") || {};
  const header = screen.components.find(component => component.type === "header");
  const body = screen.components.filter(component => component.type !== "demo_banner" && component.type !== "header").map(component => {
    const renderer = componentRenderers[component.type];
    return renderer ? renderer(component) : "";
  }).join("");
  return '<div class="app-shell">' + renderDemoBanner(banner, spec.global.persistent_demo_banner) +
    (header ? componentRenderers.header(header) : "") + '<main class="page-content">' + body + '</main>' +
    renderNavigation(spec.global.navigation, path) + '</div>';
}
