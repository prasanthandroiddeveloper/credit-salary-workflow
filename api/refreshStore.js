const refreshTokens = new Set();

module.exports = {
  add: (token) => refreshTokens.add(token),
  remove: (token) => refreshTokens.delete(token),
  has: (token) => refreshTokens.has(token)
};
