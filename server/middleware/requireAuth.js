const { parseCookies } = require("../lib/cookies");
const { verifyToken } = require("../lib/auth");

function requireAuth(event) {
  const cookies = parseCookies(event);
  const token = cookies.token;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded = verifyToken(token);

  return {
    userId: decoded.userId,
    email: decoded.email,
  };
}

module.exports = requireAuth;