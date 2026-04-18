import { links } from '../config/links.js';
import { staticContent } from '../data/static-content.js';
import { showQuizPage } from '../ui/navigation.js';

const createLinkItem = ({ label, href }) => `
  <li>
    <a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>
  </li>
`;

export const renderHomePage = () => {
  const container = document.querySelector('#home-content');

  if (!container) {
    return;
  }

  const { homePage, mirrorNotice } = staticContent;

  container.innerHTML = `
    <div class="home-page-shell">
      <header class="home-title-area">
        <h1>${homePage.title}</h1>
        <p>${homePage.subtitle}</p>
        <button type="button" id="start-test-button">${homePage.startButtonText}</button>
      </header>

      <section class="home-author-area" aria-labelledby="home-author-title">
        <h2 id="home-author-title">${homePage.authorSectionTitle}</h2>
        <p>
          <a href="${links.originalAuthor.href}" target="_blank" rel="noopener noreferrer">
            ${links.originalAuthor.label}
          </a>
        </p>
      </section>

      <section class="home-links-area" aria-labelledby="home-links-title">
        <h2 id="home-links-title">${homePage.externalLinksTitle}</h2>
        <ul>
          ${createLinkItem(links.bilibiliOptimized)}
          ${createLinkItem(links.githubMirror)}
        </ul>
      </section>

      <section class="home-notice-area" aria-labelledby="mirror-notice-title">
        <h2 id="mirror-notice-title">${mirrorNotice.title}</h2>
        <ul>
          ${mirrorNotice.body.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>
    </div>
  `;

  const startButton = container.querySelector('#start-test-button');

  if (startButton) {
    startButton.addEventListener('click', showQuizPage);
  }
};
