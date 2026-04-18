import { getState } from '../state/store.js';

const UNFINISHED_HINT_TEXT = '请先完成当前全部题目后再提交。';
const READY_TO_SUBMIT_HINT_TEXT = '已完成当前全部题目，可以提交并查看结果。';

export const updateQuizActions = () => {
  const { currentCompletedCount, currentVisibleQuestionTotal } = getState();
  const submitButton = document.querySelector('#quiz-submit-button');
  const hintText = document.querySelector('#quiz-hint-text');
  const isReadyToSubmit = currentVisibleQuestionTotal > 0
    && currentCompletedCount === currentVisibleQuestionTotal;

  if (submitButton) {
    submitButton.disabled = !isReadyToSubmit;
  }

  if (hintText) {
    hintText.textContent = isReadyToSubmit
      ? READY_TO_SUBMIT_HINT_TEXT
      : UNFINISHED_HINT_TEXT;
  }
};
