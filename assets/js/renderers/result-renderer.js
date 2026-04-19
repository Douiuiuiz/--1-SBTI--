import { staticContent } from '../data/static-content.js';
import { getState } from '../state/store.js';
import { initializeAuthorMessageCollapsible } from '../ui/collapsible.js';
import { restartQuizPage, showHomePage } from '../ui/navigation.js';

const formatMatchRate = (matchRate = 0) => `${Math.round(matchRate * 100)}%`;

const createDimensionSummaryMarkup = (dimensionSummary = []) => `
  <ul class="result-dimension-list">
    ${dimensionSummary.map((dimension) => `
      <li class="result-dimension-item">
        <span class="result-dimension-name">${dimension.name}</span>
        <span class="result-dimension-level">${dimension.level}</span>
        <span class="result-dimension-score">${dimension.score}</span>
      </li>
    `).join('')}
  </ul>
`;

export const renderResultPage = () => {
  const heroContainer = document.querySelector('#result-hero');
  const detailsContainer = document.querySelector('#result-details');
  const authorContainer = document.querySelector('#author-message');
  const { finalResult } = getState();

  if (!heroContainer || !detailsContainer || !authorContainer || !finalResult) {
    return;
  }

  heroContainer.innerHTML = `
    <div class="result-hero-shell">
      <div class="result-hero-poster-column">
        <img
          class="result-poster"
          src="${finalResult.poster}"
          alt="${finalResult.nameZh}"
        >
        <p class="result-poster-caption">${staticContent.resultPage.posterFallbackCaption}</p>
      </div>
      <div class="result-hero-meta-column">
        <p class="result-mode-kicker">${staticContent.resultPage.modeKicker}</p>
        <p class="result-code">${finalResult.code}</p>
        <h2 class="result-name">${finalResult.nameZh}</h2>
        <p class="result-match-rate">\u5339\u914d\u5ea6 ${formatMatchRate(finalResult.matchRate)}</p>
        <p class="result-subtitle">${finalResult.subtitle}</p>
      </div>
    </div>
  `;

  detailsContainer.innerHTML = `
    <section class="result-description-block" aria-labelledby="result-description-title">
      <h3 id="result-description-title">${staticContent.resultPage.descriptionTitle}</h3>
      <p class="result-description-text">${finalResult.descriptionLong}</p>
    </section>
    <section class="result-dimensions-block" aria-labelledby="result-dimensions-title">
      <h3 id="result-dimensions-title">${staticContent.resultPage.dimensionsTitle}</h3>
      ${createDimensionSummaryMarkup(finalResult.dimensionSummary)}
    </section>
    <section class="result-friendship-block" aria-labelledby="result-friendship-title">
      <h3 id="result-friendship-title">${staticContent.resultPage.friendshipTipTitle}</h3>
      <p class="result-friendship-text">${finalResult.friendshipTip}</p>
    </section>
    <div class="result-actions-row">
      <button type="button" class="result-secondary-button" id="result-home-button">
        \u8fd4\u56de\u9996\u9875
      </button>
      <button type="button" class="result-primary-button" id="result-retest-button">
        \u91cd\u65b0\u6d4b\u8bd5
      </button>
    </div>
  `;

  authorContainer.innerHTML = `
    <section class="author-message-shell" aria-labelledby="author-message-toggle">
      <button
        type="button"
        class="author-message-toggle"
        id="author-message-toggle"
        aria-expanded="false"
        aria-controls="author-message-content"
      >
        ${staticContent.authorMessage.title}
      </button>
      <div class="author-message-content" id="author-message-content" hidden>
        ${staticContent.authorMessage.body.map((paragraph) => `
          <p class="author-message-paragraph">${paragraph}</p>
        `).join('')}
      </div>
    </section>
  `;

  initializeAuthorMessageCollapsible();

  const homeButton = document.querySelector('#result-home-button');
  const retestButton = document.querySelector('#result-retest-button');

  if (homeButton) {
    homeButton.onclick = showHomePage;
  }

  if (retestButton) {
    retestButton.onclick = restartQuizPage;
  }
};
