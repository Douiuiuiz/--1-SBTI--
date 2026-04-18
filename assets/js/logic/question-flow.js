import { questions } from '../data/questions.js';
import { fixedSpecialQuestion } from '../data/special-questions.js';
import { resetTestState, updateState } from '../state/store.js';

const cloneQuestion = (question) => ({
  ...question,
  options: question.options.map((option) => ({ ...option }))
});

export const shuffleRegularQuestions = (questionList = questions) => {
  const shuffledQuestions = questionList.map(cloneQuestion);

  for (let index = shuffledQuestions.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const currentQuestion = shuffledQuestions[index];

    shuffledQuestions[index] = shuffledQuestions[randomIndex];
    shuffledQuestions[randomIndex] = currentQuestion;
  }

  return shuffledQuestions;
};

export const insertFixedSpecialQuestion = (
  questionSequence,
  specialQuestion = fixedSpecialQuestion
) => [...questionSequence, cloneQuestion(specialQuestion)];

export const createCurrentRoundQuestionSequence = () => {
  const shuffledRegularQuestions = shuffleRegularQuestions();

  return insertFixedSpecialQuestion(shuffledRegularQuestions);
};

export const startNewTestRound = () => {
  resetTestState();

  const currentQuestionSequence = createCurrentRoundQuestionSequence();

  return updateState({
    currentQuestionSequence,
    currentVisibleQuestionTotal: 31,
    currentCompletedCount: 0,
    answersByQuestionId: {},
    hiddenQuestionInserted: false,
    dimensionScores: {},
    finalResult: null,
    shouldResetScroll: true
  });
};
