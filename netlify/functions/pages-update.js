const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const requireAuth = require("../../server/middleware/requireAuth");
const { json } = require("../../server/lib/response");
const { slugify } = require("../../server/lib/slug");
const { isValidSlug } = require("../../server/lib/validators");

exports.handler = async (event) => {
  if (event.httpMethod !== "PUT") {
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

    if (typeof body.title === "string" && body.title.trim()) {
      page.title = body.title.trim();
    }

    if (typeof body.themeKey === "string" && body.themeKey.trim()) {
      page.themeKey = body.themeKey.trim();
    }

    if (Array.isArray(body.sectionOrder) && body.sectionOrder.length) {
      page.sectionOrder = body.sectionOrder;
    }

    if (body.hero && typeof body.hero === "object") {
      page.hero = {
        ...page.hero,
        ...body.hero,
      };
    }

    if (Array.isArray(body.features)) {
      page.features = body.features.slice(0, 6);
    }

    if (Array.isArray(body.gallery)) {
      page.gallery = body.gallery.slice(0, 8);
    }

    if (body.contact && typeof body.contact === "object") {
      page.contact = {
        ...page.contact,
        ...body.contact,
      };
    }

    if (typeof body.slug === "string" && body.slug.trim()) {
      const newSlug = slugify(body.slug);

      if (!isValidSlug(newSlug)) {
        return json(400, { message: "Invalid slug format" });
      }

      const existingSlugPage = await Page.findOne({
        slug: newSlug,
        _id: { $ne: page._id },
      });

      if (existingSlugPage) {
        return json(409, { message: "Slug already in use" });
      }

      page.slug = newSlug;
    }

    await page.save();

    return json(200, {
      message: "Page updated successfully",
      page,
    });
  } catch (error) {
    console.error("Update page error:", error);

    if (error.message === "Unauthorized") {
      return json(401, { message: "Unauthorized" });
    }

    return json(500, { message: "Internal server error" });
  }
};