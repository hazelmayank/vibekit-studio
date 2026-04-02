const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();

    const slug = event.queryStringParameters?.slug;

    if (!slug) {
      return json(400, { message: "Slug is required" });
    }

    const page = await Page.findOne({
      slug,
      status: "published",
    }).select("-userId");

    if (!page) {
      return json(404, { message: "Published page not found" });
    }

    return json(200, { page });
  } catch (error) {
    console.error("Public page by slug error:", error);
    return json(500, { message: "Internal server error" });
  }
};