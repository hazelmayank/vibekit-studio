const connectDB = require("../../server/config/db");
const User = require("../../server/models/user");
const { comparePassword, signToken } = require("../../server/lib/auth");
const { createAuthCookie } = require("../../server/lib/cookies");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();

    const { email, password } = JSON.parse(event.body || "{}");

    if (!email || !password) {
      return json(400, { message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return json(401, { message: "Invalid credentials" });
    }

    const isMatch = await comparePassword(password, user.passwordHash);

    if (!isMatch) {
      return json(401, { message: "Invalid credentials" });
    }

    const token = signToken(user);
    const authCookie = createAuthCookie(token);

    return json(
      200,
      {
        message: "Login successful",
        user: {
          id: user._id,
          email: user.email,
        },
      },
      {
        "Set-Cookie": authCookie,
      }
    );
  } catch (error) {
    console.error("Login error:", error);
    return json(500, { message: "Internal server error" });
  }
};