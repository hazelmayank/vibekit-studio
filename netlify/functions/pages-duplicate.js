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
    const { id } = body;

    if (!id) {
      return json(400, { message: "Page id is required" });
    }

    const existingPage = await Page.findOne({
      _id: id,
      userId: user.userId,
    });

    if (!existingPage) {
      return json(404, { message: "Page not found" });
    }

    const newTitle = `${existingPage.title} Copy`;
    const newSlug = await generateUniqueSlug(newTitle);

    const duplicatedPage = await Page.create({
      userId: user.userId,
      title: newTitle,
      slug: newSlug,
      status: "draft",
      themeKey: existingPage.themeKey,
      sectionOrder: existingPage.sectionOrder,
      hero: existingPage.hero,
      features: existingPage.features,
      gallery: existingPage.gallery,
      contact: existingPage.contact,
      viewCount: 0,
      publishedAt: null,
    });

    return json(201, {
      message: "Page duplicated successfully",
      page: duplicatedPage,
    });
  } catch (error) {
    console.error("Duplicate page error:", error);

    if (error.message === "Unauthorized") {
      return json(401, { message: "Unauthorized" });
    }

    return json(500, { message: "Internal server error" });
  }
};