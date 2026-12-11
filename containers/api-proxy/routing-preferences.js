'use strict';

const { globMatch } = require('./model-utils');

function preferenceIndex(choice, preferences) {
  const model = choice.model.slice(choice.model.indexOf('/') + 1);
  return (preferences || []).findIndex(pattern => globMatch(pattern, model));
}

function applyPreferences(route, preferences) {
  if (!preferences?.length) return route;
  const positions = [];
  const matched = [];
  route.ranked_choices.forEach((choice, index) => {
    const priority = preferenceIndex(choice, preferences);
    if (priority >= 0) {
      positions.push(index);
      matched.push({ choice, priority });
    }
  });
  matched.sort((a, b) => a.priority - b.priority);
  const rankedChoices = [...route.ranked_choices];
  positions.forEach((position, index) => { rankedChoices[position] = matched[index].choice; });
  return { ...route, ranked_choices: rankedChoices };
}

module.exports = { applyPreferences, preferenceIndex };
