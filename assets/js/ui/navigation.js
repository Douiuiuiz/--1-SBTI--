import { updateState } from '../state/store.js';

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

  home.hidden = true;
  quiz.hidden = false;
  result.hidden = true;

  updateState({
    currentPage: 'quiz',
    shouldResetScroll: true
  });
};
