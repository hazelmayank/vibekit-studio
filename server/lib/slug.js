const Page=require("../models/page");

function slugify(text = "") {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function generateUniqueSlug(title) {
  const baseSlug = slugify(title || "untitled-page") || "untitled-page";
  let candidate = baseSlug;
  let count = 1;

  while (await Page.findOne({ slug: candidate })) {
    candidate = `${baseSlug}-${count}`;
    count++;
  }

  return candidate;
}

module.exports = {
  slugify,
  generateUniqueSlug,
};