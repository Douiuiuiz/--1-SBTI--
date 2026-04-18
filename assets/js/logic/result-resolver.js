import { dimensions } from '../data/dimensions.js';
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

export const resolveRegularResult = (dimensionScores) => {
  const bestMatch = findBestRegularResultMatch(dimensionScores);

  if (!bestMatch) {
    return null;
  }

  const {
    candidate,
    matchRate
  } = bestMatch;

  return {
    code: candidate.code,
    nameZh: candidate.nameZh,
    subtitle: candidate.subtitle,
    descriptionLong: candidate.descriptionLong,
    poster: candidate.poster,
    friendshipTip: candidate.friendshipTip,
    matchRate,
    dimensionSummary: createDimensionSummary(dimensionScores)
  };
};

export const updateRegularFinalResult = () => {
  const { dimensionScores } = getState();
  const finalResult = resolveRegularResult(dimensionScores);

  updateState({
    finalResult
  });

  return finalResult;
};
