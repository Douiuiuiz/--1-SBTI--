import { getState, updateState } from '../state/store.js';

const hasAnsweredQuestion = (answersByQuestionId, questionId) => (
  Object.prototype.hasOwnProperty.call(answersByQuestionId, questionId)
);

export const calculateCompletedCount = (
  currentQuestionSequence,
  answersByQuestionId
) => currentQuestionSequence.reduce(
  (count, question) => (
    hasAnsweredQuestion(answersByQuestionId, question.id) ? count + 1 : count
  ),
  0
);

export const updateQuizProgress = () => {
  const {
    currentQuestionSequence,
    currentVisibleQuestionTotal,
    answersByQuestionId
  } = getState();
  const progressText = document.querySelector('#quiz-progress-text');
  const progressFill = document.querySelector('#quiz-progress-fill');
  const completedCount = calculateCompletedCount(
    currentQuestionSequence,
    answersByQuestionId
  );
  const progressRatio = currentVisibleQuestionTotal > 0
    ? completedCount / currentVisibleQuestionTotal
    : 0;

  updateState({
    currentCompletedCount: completedCount
  });

  if (progressText) {
    progressText.textContent = `${completedCount} / ${currentVisibleQuestionTotal}`;
  }

  if (progressFill) {
    progressFill.style.width = `${progressRatio * 100}%`;
  }

  return {
    completedCount,
    currentVisibleQuestionTotal,
    progressRatio
  };
};
