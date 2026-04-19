import { startNewTestRound } from '../logic/question-flow.js';
import { renderQuizPage } from '../renderers/quiz-renderer.js';
import { resetTestState, updateState } from '../state/store.js';
import { resetScrollPosition } from '../utils/scroll.js';

const getPageSections = () => ({
  home: document.querySelector('#home'),
  quiz: document.querySelector('#quiz'),
  result: document.querySelector('#result')
});

const bindQuizHomeButton = () => {
  const backHomeButton = document.querySelector('#quiz-back-home-button');

  if (backHomeButton) {
    backHomeButton.onclick = showHomePage;
  }
};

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

  bindQuizHomeButton();
  resetScrollPosition();
};

export const showHomePage = () => {
  const { home, quiz, result } = getPageSections();

  if (!home || !quiz || !result) {
    return;
  }

  resetTestState();

  home.hidden = false;
  quiz.hidden = true;
  result.hidden = true;

  updateState({
    currentPage: 'home',
    shouldResetScroll: true
  });

  resetScrollPosition();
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

  resetScrollPosition();
};

export const restartQuizPage = () => {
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

  bindQuizHomeButton();
  resetScrollPosition();
};
