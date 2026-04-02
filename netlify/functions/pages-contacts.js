const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const ContactSubmission = require("../../server/models/ContactSubmission");
const requireAuth = require("../../server/middleware/requireAuth");
const { json } = require("../../server/lib/response");

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();
    const user = requireAuth(event);

    const id = event.queryStringParameters?.id;
    const limitRaw = event.queryStringParameters?.limit;
    const limit = Math.max(
      1,
      Math.min(100, Number.parseInt(limitRaw || "50", 10) || 50)
    );

    if (!id) {
      return json(400, { message: "Page id is required" });
    }

    const page = await Page.findOne({
      _id: id,
      userId: user.userId,
    }).select("_id");

    if (!page) {
      return json(404, { message: "Page not found" });
    }

    const submissions = await ContactSubmission.find({
      pageId: page._id,
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select("name email message createdAt");

    return json(200, { submissions });
  } catch (error) {
    console.error("Pages contacts error:", error);

    if (error.message === "Unauthorized") {
      return json(401, { message: "Unauthorized" });
    }

    return json(500, { message: "Internal server error" });
  }
};

