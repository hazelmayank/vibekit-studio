const { clearAuthCookie } = require("../../server/lib/cookies");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    return json(
      200,
      { message: "Logout successful" },
      {
        "Set-Cookie": clearAuthCookie(),
      }
    );
  } catch (error) {
    console.error("Logout error:", error);
    return json(500, { message: "Internal server error" });
  }
};