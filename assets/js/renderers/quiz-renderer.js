import { ensureHiddenDrinkQuestionInserted } from '../logic/question-flow.js';
import { updateFinalResult } from '../logic/result-resolver.js';
import { updateDimensionScores } from '../logic/scoring.js';
import { renderResultPage } from '../renderers/result-renderer.js';
import { getState, updateState } from '../state/store.js';
import { updateQuizActions } from '../ui/actions.js';
import { showResultPage } from '../ui/navigation.js';
import { updateQuizProgress } from '../ui/progress.js';

const OPTION_MARKERS = ['A', 'B', 'C', 'D'];

const createOptionButton = (questionId, option, optionIndex, selectedValue) => `
  <button
    type="button"
    class="quiz-option-button${selectedValue === option.value ? ' is-selected' : ''}"
    data-question-id="${questionId}"
    data-option-value="${option.value}"
    aria-pressed="${selectedValue === option.value}"
  >
    <span class="quiz-option-marker">${OPTION_MARKERS[optionIndex] || optionIndex + 1}</span>
    <span class="quiz-option-label">${option.label}</span>
  </button>
`;

const createQuestionCard = (question, index, answersByQuestionId) => `
  <article class="quiz-question-card" data-question-id="${question.id}">
    <div class="quiz-question-meta">
      <span class="quiz-question-order">第 ${index + 1} 题</span>
      <span class="quiz-question-dimension" aria-label="dimension hidden">
        维度隐藏
      </span>
    </div>
    <h3 class="quiz-question-text">${question.text}</h3>
    <div class="quiz-option-list" role="list">
      ${question.options
        .map((option, optionIndex) => (
          createOptionButton(question.id, option, optionIndex, answersByQuestionId[question.id])
        ))
        .join('')}
    </div>
  </article>
`;

const renderQuestionList = (questionsContainer, currentQuestionSequence, answersByQuestionId) => {
  questionsContainer.innerHTML = `
    <div class="quiz-question-list" id="quiz-question-list">
      ${currentQuestionSequence
        .map((question, index) => createQuestionCard(question, index, answersByQuestionId))
        .join('')}
    </div>
  `;
};

const syncQuizUiState = () => {
  updateQuizProgress();
  updateQuizActions();
};

const handleQuizSubmit = (event) => {
  const submitButton = event.currentTarget;

  if (submitButton.disabled) {
    return;
  }

  updateDimensionScores();
  updateFinalResult();
  renderResultPage();
  showResultPage();
};

const handleQuestionOptionClick = (event) => {
  const optionButton = event.target.closest('.quiz-option-button');

  if (!optionButton) {
    return;
  }

  const { questionId, optionValue } = optionButton.dataset;
  const { answersByQuestionId } = getState();

  updateState({
    answersByQuestionId: {
      ...answersByQuestionId,
      [questionId]: Number(optionValue)
    }
  });

  const questionsContainer = document.querySelector('#quiz-questions');
  ensureHiddenDrinkQuestionInserted();

  const {
    currentQuestionSequence,
    answersByQuestionId: latestAnswersByQuestionId
  } = getState();

  if (!questionsContainer) {
    return;
  }

  renderQuestionList(questionsContainer, currentQuestionSequence, latestAnswersByQuestionId);
  syncQuizUiState();
};

export const renderQuizPage = () => {
  const progressContainer = document.querySelector('#quiz-progress');
  const questionsContainer = document.querySelector('#quiz-questions');
  const actionsContainer = document.querySelector('#quiz-actions');

  if (!progressContainer || !questionsContainer || !actionsContainer) {
    return;
  }

  const {
    currentQuestionSequence,
    currentVisibleQuestionTotal,
    answersByQuestionId
  } = getState();

  progressContainer.innerHTML = `
    <div class="quiz-progress-shell">
      <div class="quiz-progress-text" id="quiz-progress-text">
        0 / ${currentVisibleQuestionTotal}
      </div>
      <div class="quiz-progress-bar" aria-hidden="true">
        <span class="quiz-progress-fill" id="quiz-progress-fill" style="width: 0%;"></span>
      </div>
    </div>
  `;

  renderQuestionList(questionsContainer, currentQuestionSequence, answersByQuestionId);
  questionsContainer.onclick = handleQuestionOptionClick;

  actionsContainer.innerHTML = `
    <div class="quiz-actions-shell">
      <p class="quiz-hint-text" id="quiz-hint-text">
        请先完成当前全部题目后再提交。
      </p>
      <div class="quiz-button-row">
        <button type="button" id="quiz-back-home-button">返回首页</button>
        <button type="button" id="quiz-submit-button" disabled>提交并查看结果</button>
      </div>
    </div>
  `;

  const submitButton = document.querySelector('#quiz-submit-button');

  if (submitButton) {
    submitButton.onclick = handleQuizSubmit;
  }

  syncQuizUiState();
};
