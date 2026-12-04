import { renderDemoBanner, renderHeader, renderHeroCard, renderProgress, renderNotice, renderButton, renderProfileSummary } from "./base.js";
import { renderSummaryCards, renderTransactionList, renderFormPreview, renderReviewCards } from "./data-cards.js";
import { renderVideoPlaceholder, renderStatusCard, renderRoleSwitcher, renderInformationLink } from "./information.js";
import { renderEmptyState, renderLoadingState, renderErrorState } from "./states.js";
export const componentRenderers = {
  header: renderHeader, hero_card: renderHeroCard, progress: renderProgress, notice: renderNotice,
  button: renderButton, profile_summary: renderProfileSummary, summary_cards: renderSummaryCards,
  transaction_list: renderTransactionList, form_preview: renderFormPreview, review_cards: renderReviewCards,
  video_placeholder: renderVideoPlaceholder, status_card: renderStatusCard, role_switcher: renderRoleSwitcher,
  information_link: renderInformationLink, empty_state: renderEmptyState, loading_state: renderLoadingState,
  error_state: renderErrorState
};
export { renderDemoBanner, renderEmptyState, renderLoadingState, renderErrorState };
