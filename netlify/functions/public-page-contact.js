const connectDB = require("../../server/config/db");
const Page = require("../../server/models/page");
const ContactSubmission = require("../../server/models/ContactSubmission");
const { json } = require("../../server/lib/response");
const { isValidEmail } = require("../../server/lib/validators");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { message: "Method not allowed" });
  }

  try {
    await connectDB();

    const body = JSON.parse(event.body || "{}");
    const { slug, name, email, message } = body;

    if (!slug || !name || !email || !message) {
      return json(400, { message: "All fields are required" });
    }

    if (!isValidEmail(email)) {
      return json(400, { message: "Invalid email format" });
    }

    const page = await Page.findOne({
      slug,
      status: "published",
    });

    if (!page) {
      return json(404, { message: "Published page not found" });
    }

    const submission = await ContactSubmission.create({
      pageId: page._id,
      slug,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });

    return json(201, {
      message: "Contact form submitted successfully",
      submission,
    });
  } catch (error) {
    console.error("Public page contact error:", error);
    return json(500, { message: "Internal server error" });
  }
};