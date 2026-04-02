const connectDB = require("../../server/config/db");
const User = require("../../server/models/user");
const { hashPassword, signToken } = require("../../server/lib/auth");
const { createAuthCookie } = require("../../server/lib/cookies");
const { json } = require("../../server/lib/response");
const {
  isValidEmail,
  isValidPassword,
} = require("../../server/lib/validators");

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

    if (!isValidEmail(email)) {
      return json(400, { message: "Invalid email format" });
    }

    if (!isValidPassword(password)) {
      return json(400, {
        message: "Password must be at least 6 characters long",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return json(409, { message: "User already exists" });
    }

    const passwordHash = await hashPassword(password);

    const user = await User.create({
      email: email.toLowerCase(),
      passwordHash,
    });

    const token = signToken(user);
    const authCookie = createAuthCookie(token);

    return json(
      201,
      {
        message: "Signup successful",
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
    console.error("Signup error:", error);
    return json(500, { message: "Internal server error" });
  }
};