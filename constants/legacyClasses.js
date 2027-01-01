// Misspelled class names that older versions of the generator published.
// Keyed by the correct class for the same file. Sites load this CSS from the CDN, so they must keep working.
const legacyClasses = {
  "clerk-horizontal-light": ["clerk--darkhorizontal", "clerk--darkinline"],
  "erlang-vertical2": ["erlang-2vertical", "erlang-2stacked"],
  mariadb2: ["maria-mariadb2"],
  mongodb2: ["mongo-mongodb2"],
  "mongodb2-horizontal": ["mongo-mongodb2-horizontal", "mongo-mongodb2-inline"],
};

export default legacyClasses;
