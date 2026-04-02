const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const requireAuth = require("../../server/middleware/requireAuth");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();
    const user = requireAuth(event);

    const pages = await Page.find({ userId: user.userId })
      .sort({ updatedAt: -1 })
      .select("title slug status themeKey viewCount createdAt updatedAt publishedAt");

    return json(200, { pages });
  } catch (error) {
    console.error("List pages error:", error);

    if (error.message === "Unauthorized") {
      return json(401, { message: "Unauthorized" });
    }

    return json(500, { message: "Internal server error" });
  }
};