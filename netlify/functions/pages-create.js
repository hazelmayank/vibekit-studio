const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const requireAuth = require("../../server/middleware/requireAuth");
const { json } = require("../../server/lib/response");
const { generateUniqueSlug } = require("../../server/lib/slug");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();
    const user = requireAuth(event);

    const body = JSON.parse(event.body || "{}");
    const title = (body.title || "Untitled Page").trim();
    const themeKey = (body.themeKey || "minimal").trim();

    const slug = await generateUniqueSlug(title);

    const page = await Page.create({
      userId: user.userId,
      title,
      slug,
      themeKey,
    });

    return json(201, {
      message: "Page created successfully",
      page,
    });
  } catch (error) {
    console.error("Create page error:", error);

    if (error.message === "Unauthorized") {
      return json(401, { message: "Unauthorized" });
    }

    return json(500, { message: "Internal server error" });
  }
};