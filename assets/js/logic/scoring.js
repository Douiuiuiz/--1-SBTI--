import { dimensions } from '../data/dimensions.js';
import { questions } from '../data/questions.js';
import { getState, updateState } from '../state/store.js';

const getScoreLevel = (score) => {
  if (score <= 3) {
    return 'L';
  }

  if (score === 4) {
    return 'M';
  }

  return 'H';
};

const createInitialDimensionScores = (dimensionList = dimensions) => (
  dimensionList.reduce((scores, dimension) => {
    scores[dimension.code] = {
      code: dimension.code,
      name: dimension.name,
      group: dimension.group,
      score: 0,
      level: null
    };

    return scores;
  }, {})
);

export const readRegularQuestionScores = (
  answersByQuestionId,
  questionList = questions
) => questionList.reduce((scoreEntries, question) => {
  const answerValue = answersByQuestionId[question.id];

  if (typeof answerValue !== 'number') {
    return scoreEntries;
  }

  scoreEntries.push({
    id: question.id,
    dimension: question.dimension,
    score: answerValue
  });

  return scoreEntries;
}, []);

export const calculateDimensionScores = (
  answersByQuestionId,
  questionList = questions,
  dimensionList = dimensions
) => {
  const dimensionScores = createInitialDimensionScores(dimensionList);
  const regularQuestionScores = readRegularQuestionScores(
    answersByQuestionId,
    questionList
  );

  regularQuestionScores.forEach(({ dimension, score }) => {
    if (!dimensionScores[dimension]) {
      return;
    }

    dimensionScores[dimension].score += score;
  });

  Object.values(dimensionScores).forEach((dimensionScore) => {
    dimensionScore.level = getScoreLevel(dimensionScore.score);
  });

  return dimensionScores;
};

export const updateDimensionScores = () => {
  const { answersByQuestionId } = getState();
  const dimensionScores = calculateDimensionScores(answersByQuestionId);

  updateState({
    dimensionScores
  });

  return dimensionScores;
};
