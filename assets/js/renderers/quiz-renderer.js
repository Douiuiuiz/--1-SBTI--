export const renderQuizPage = () => {
  const progressContainer = document.querySelector('#quiz-progress');
  const questionsContainer = document.querySelector('#quiz-questions');
  const actionsContainer = document.querySelector('#quiz-actions');

  if (!progressContainer || !questionsContainer || !actionsContainer) {
    return;
  }

  progressContainer.innerHTML = `
    <div class="quiz-progress-shell">
      <div class="quiz-progress-text" id="quiz-progress-text">0 / 31</div>
      <div class="quiz-progress-bar" aria-hidden="true">
        <span class="quiz-progress-fill" style="width: 0%;"></span>
      </div>
    </div>
  `;

  questionsContainer.innerHTML = `
    <div class="quiz-question-list-placeholder" id="quiz-question-list-placeholder">
      测试题列表将在后续步骤接入。
    </div>
  `;

  actionsContainer.innerHTML = `
    <div class="quiz-actions-shell">
      <p class="quiz-hint-text" id="quiz-hint-text">
        当前仅为测试页静态骨架，占位文案将在后续步骤接入真实状态。
      </p>
      <div class="quiz-button-row">
        <button type="button" id="quiz-back-home-button">返回首页</button>
        <button type="button" id="quiz-submit-button" disabled>提交并查看结果</button>
      </div>
    </div>
  `;
};
