import { updateState } from '../state/store.js';
import { startNewTestRound } from '../logic/question-flow.js';
import { renderQuizPage } from '../renderers/quiz-renderer.js';

const getPageSections = () => ({
  home: document.querySelector('#home'),
  quiz: document.querySelector('#quiz'),
  result: document.querySelector('#result')
});

export const showQuizPage = () => {
  const { home, quiz, result } = getPageSections();

  if (!home || !quiz || !result) {
    return;
  }

  startNewTestRound();
  renderQuizPage();

  home.hidden = true;
  quiz.hidden = false;
  result.hidden = true;

  updateState({
    currentPage: 'quiz',
    shouldResetScroll: true
  });

  const backHomeButton = document.querySelector('#quiz-back-home-button');

  if (backHomeButton) {
    backHomeButton.onclick = showHomePage;
  }
};

export const showHomePage = () => {
  const { home, quiz, result } = getPageSections();

  if (!home || !quiz || !result) {
    return;
  }

  home.hidden = false;
  quiz.hidden = true;
  result.hidden = true;

  updateState({
    currentPage: 'home',
    shouldResetScroll: true
  });
};

export const showResultPage = () => {
  const { home, quiz, result } = getPageSections();

  if (!home || !quiz || !result) {
    return;
  }

  home.hidden = true;
  quiz.hidden = true;
  result.hidden = false;

  updateState({
    currentPage: 'result',
    shouldResetScroll: true
  });
};
