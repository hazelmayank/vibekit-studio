const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();

    const body = JSON.parse(event.body || "{}");
    const { slug } = body;

    if (!slug) {
      return json(400, { message: "Slug is required" });
    }

    const page = await Page.findOneAndUpdate(
      { slug, status: "published" },
      { $inc: { viewCount: 1 } },
      { new: true }
    );

    if (!page) {
      return json(404, { message: "Published page not found" });
    }

    return json(200, {
      message: "View recorded",
      viewCount: page.viewCount,
    });
  } catch (error) {
    console.error("Public page view error:", error);
    return json(500, { message: "Internal server error" });
  }
};