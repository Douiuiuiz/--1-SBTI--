import { resultPatterns } from '../data/result-patterns.js';

const getDimensionLevels = (dimensionScores) => Object.values(dimensionScores).reduce(
  (levels, dimensionScore) => {
    levels[dimensionScore.code] = dimensionScore.level;
    return levels;
  },
  {}
);

export const calculatePatternMatch = (dimensionScores, resultPattern) => {
  const dimensionLevels = getDimensionLevels(dimensionScores);
  const patternEntries = Object.entries(resultPattern.pattern);
  const matchedDimensions = [];
  const mismatchedDimensions = [];

  patternEntries.forEach(([dimensionCode, expectedLevel]) => {
    const actualLevel = dimensionLevels[dimensionCode];

    if (actualLevel === expectedLevel) {
      matchedDimensions.push(dimensionCode);
      return;
    }

    mismatchedDimensions.push({
      code: dimensionCode,
      expectedLevel,
      actualLevel
    });
  });

  const totalDimensions = patternEntries.length;
  const matchedCount = matchedDimensions.length;
  const mismatchCount = mismatchedDimensions.length;
  const matchRate = totalDimensions > 0 ? matchedCount / totalDimensions : 0;

  return {
    candidate: resultPattern,
    matchedCount,
    mismatchCount,
    totalDimensions,
    matchRate,
    matchedDimensions,
    mismatchedDimensions
  };
};

export const findBestRegularResultMatch = (
  dimensionScores,
  patternLibrary = resultPatterns
) => patternLibrary.reduce((bestMatch, resultPattern) => {
  const currentMatch = calculatePatternMatch(dimensionScores, resultPattern);

  if (!bestMatch) {
    return currentMatch;
  }

  if (currentMatch.matchedCount > bestMatch.matchedCount) {
    return currentMatch;
  }

  if (
    currentMatch.matchedCount === bestMatch.matchedCount
    && currentMatch.mismatchCount < bestMatch.mismatchCount
  ) {
    return currentMatch;
  }

  return bestMatch;
}, null);
