const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const requireAuth = require("../../server/middleware/requireAuth");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();
    const user = requireAuth(event);

    const body = JSON.parse(event.body || "{}");
    const { id } = body;

    if (!id) {
      return json(400, { message: "Page id is required" });
    }

    const page = await Page.findOne({
      _id: id,
      userId: user.userId,
    });

    if (!page) {
      return json(404, { message: "Page not found" });
    }

    page.status = "published";
    page.publishedAt = new Date();

    await page.save();

    return json(200, {
      message: "Page published successfully",
      page,
      publicUrl: `/p/${page.slug}`,
    });
  } catch (error) {
    console.error("Publish page error:", error);

    if (error.message === "Unauthorized") {
      return json(401, { message: "Unauthorized" });
    }

    return json(500, { message: "Internal server error" });
  }
};