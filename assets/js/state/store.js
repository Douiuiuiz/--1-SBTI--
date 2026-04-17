const createInitialState = () => ({
  currentPage: 'home',
  currentQuestionSequence: [],
  currentVisibleQuestionTotal: 0,
  currentCompletedCount: 0,
  answersByQuestionId: {},
  hiddenQuestionInserted: false,
  dimensionScores: {},
  finalResult: null,
  shouldResetScroll: true
});

const appState = createInitialState();

export const getState = () => ({
  ...appState,
  currentQuestionSequence: [...appState.currentQuestionSequence],
  answersByQuestionId: { ...appState.answersByQuestionId },
  dimensionScores: { ...appState.dimensionScores }
});

export const updateState = (partialState = {}) => {
  Object.assign(appState, partialState);
  return getState();
};

export const resetTestState = () => {
  Object.assign(appState, createInitialState());
  return getState();
};
