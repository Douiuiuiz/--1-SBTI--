import { dimensions } from '../data/dimensions.js';
import { specialResults } from '../data/special-results.js';
import { hiddenSpecialQuestion } from '../data/special-questions.js';
import { getState, updateState } from '../state/store.js';
import { findBestRegularResultMatch } from './matcher.js';

const createDimensionSummary = (dimensionScores) => dimensions.map((dimension) => {
  const runtimeDimensionScore = dimensionScores[dimension.code];

  return {
    code: dimension.code,
    name: dimension.name,
    group: dimension.group,
    score: runtimeDimensionScore ? runtimeDimensionScore.score : 0,
    level: runtimeDimensionScore ? runtimeDimensionScore.level : null
  };
});

const createRuntimeResult = (sourceResult, dimensionScores, matchRate) => ({
  code: sourceResult.code,
  nameZh: sourceResult.nameZh,
  subtitle: sourceResult.subtitle,
  descriptionLong: sourceResult.descriptionLong,
  poster: sourceResult.poster,
  friendshipTip: sourceResult.friendshipTip,
  ...(sourceResult.isSpecial ? {
    isSpecial: true,
    specialType: sourceResult.specialType,
    triggerRule: sourceResult.triggerRule
  } : {}),
  matchRate,
  dimensionSummary: createDimensionSummary(dimensionScores)
});

const getDrunkTriggerValue = (specialQuestion = hiddenSpecialQuestion) => {
  const triggerOption = specialQuestion.options[specialQuestion.options.length - 1];

  return triggerOption ? triggerOption.value : null;
};

export const isDrunkResultTriggered = (
  answersByQuestionId,
  specialQuestion = hiddenSpecialQuestion
) => {
  const triggerValue = getDrunkTriggerValue(specialQuestion);

  if (triggerValue === null) {
    return false;
  }

  return answersByQuestionId[specialQuestion.id] === triggerValue;
};

const resolveRegularResultFromMatch = (bestMatch, dimensionScores) => {
  if (!bestMatch) {
    return null;
  }

  return createRuntimeResult(bestMatch.candidate, dimensionScores, bestMatch.matchRate);
};

const resolveSpecialResult = (specialResult, dimensionScores, matchRate) => (
  createRuntimeResult(specialResult, dimensionScores, matchRate)
);

export const resolveRegularResult = (dimensionScores) => {
  const bestMatch = findBestRegularResultMatch(dimensionScores);

  return resolveRegularResultFromMatch(bestMatch, dimensionScores);
};

export const updateRegularFinalResult = () => {
  const { dimensionScores } = getState();
  const finalResult = resolveRegularResult(dimensionScores);

  updateState({
    finalResult
  });

  return finalResult;
};

export const resolveFinalResult = (dimensionScores, answersByQuestionId) => {
  if (isDrunkResultTriggered(answersByQuestionId)) {
    return resolveSpecialResult(specialResults.DRUNK, dimensionScores, 1);
  }

  const bestRegularMatch = findBestRegularResultMatch(dimensionScores);

  if (!bestRegularMatch) {
    return resolveSpecialResult(specialResults.HHHH, dimensionScores, 0);
  }

  if (bestRegularMatch.matchRate < 0.6) {
    return resolveSpecialResult(
      specialResults.HHHH,
      dimensionScores,
      bestRegularMatch.matchRate
    );
  }

  return resolveRegularResultFromMatch(bestRegularMatch, dimensionScores);
};

export const updateFinalResult = () => {
  const {
    answersByQuestionId,
    dimensionScores
  } = getState();
  const finalResult = resolveFinalResult(dimensionScores, answersByQuestionId);

  updateState({
    finalResult
  });

  return finalResult;
};
