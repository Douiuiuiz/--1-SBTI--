import { getState } from '../state/store.js';

const OPTION_MARKERS = ['A', 'B', 'C', 'D'];

const createOptionButton = (questionId, option, optionIndex) => `
  <button
    type="button"
    class="quiz-option-button"
    data-question-id="${questionId}"
    data-option-value="${option.value}"
    aria-pressed="false"
  >
    <span class="quiz-option-marker">${OPTION_MARKERS[optionIndex] || optionIndex + 1}</span>
    <span class="quiz-option-label">${option.label}</span>
  </button>
`;

const createQuestionCard = (question, index) => `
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
        .map((option, optionIndex) => createOptionButton(question.id, option, optionIndex))
        .join('')}
    </div>
  </article>
`;

export const renderQuizPage = () => {
  const progressContainer = document.querySelector('#quiz-progress');
  const questionsContainer = document.querySelector('#quiz-questions');
  const actionsContainer = document.querySelector('#quiz-actions');

  if (!progressContainer || !questionsContainer || !actionsContainer) {
    return;
  }

  const { currentQuestionSequence, currentVisibleQuestionTotal } = getState();

  progressContainer.innerHTML = `
    <div class="quiz-progress-shell">
      <div class="quiz-progress-text" id="quiz-progress-text">
        0 / ${currentVisibleQuestionTotal}
      </div>
      <div class="quiz-progress-bar" aria-hidden="true">
        <span class="quiz-progress-fill" style="width: 0%;"></span>
      </div>
    </div>
  `;

  questionsContainer.innerHTML = `
    <div class="quiz-question-list" id="quiz-question-list">
      ${currentQuestionSequence.map((question, index) => createQuestionCard(question, index)).join('')}
    </div>
  `;

  actionsContainer.innerHTML = `
    <div class="quiz-actions-shell">
      <p class="quiz-hint-text" id="quiz-hint-text">
        当前仅接入题目列表结构，答题、进度和提交逻辑将在后续步骤实现。
      </p>
      <div class="quiz-button-row">
        <button type="button" id="quiz-back-home-button">返回首页</button>
        <button type="button" id="quiz-submit-button" disabled>提交并查看结果</button>
      </div>
    </div>
  `;
};
