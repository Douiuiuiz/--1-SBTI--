import { questions } from '../data/questions.js';
import {
  fixedSpecialQuestion,
  hiddenSpecialQuestion
} from '../data/special-questions.js';
import { getState, resetTestState, updateState } from '../state/store.js';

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

const getDrinkTriggerValue = (specialQuestion = fixedSpecialQuestion) => {
  const drinkOption = specialQuestion.options.find(
    (option) => option.label === '饮酒'
  );

  return drinkOption ? drinkOption.value : null;
};

export const createCurrentRoundQuestionSequence = () => {
  const shuffledRegularQuestions = shuffleRegularQuestions();

  return insertFixedSpecialQuestion(shuffledRegularQuestions);
};

export const shouldInsertHiddenDrinkQuestion = (
  answersByQuestionId,
  specialQuestion = fixedSpecialQuestion
) => {
  const drinkTriggerValue = getDrinkTriggerValue(specialQuestion);

  if (drinkTriggerValue === null) {
    return false;
  }

  return answersByQuestionId[specialQuestion.id] === drinkTriggerValue;
};

export const insertHiddenDrinkQuestion = (
  questionSequence,
  specialQuestion = hiddenSpecialQuestion
) => [...questionSequence, cloneQuestion(specialQuestion)];

export const ensureHiddenDrinkQuestionInserted = () => {
  const {
    currentQuestionSequence,
    answersByQuestionId,
    hiddenQuestionInserted
  } = getState();
  const alreadyInSequence = currentQuestionSequence.some(
    (question) => question.id === hiddenSpecialQuestion.id
  );

  if (hiddenQuestionInserted || alreadyInSequence) {
    return false;
  }

  if (!shouldInsertHiddenDrinkQuestion(answersByQuestionId)) {
    return false;
  }

  updateState({
    currentQuestionSequence: insertHiddenDrinkQuestion(currentQuestionSequence),
    currentVisibleQuestionTotal: 32,
    hiddenQuestionInserted: true
  });

  return true;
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
