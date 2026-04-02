const mongoose = require("mongoose");

const featureSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
  },
  { _id: false }
);

const galleryItemSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, default: "" },
    alt: { type: String, default: "" },
  },
  { _id: false }
);

const pageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      default: "Untitled Page",
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    themeKey: {
      type: String,
      required: true,
      default: "minimal",
    },

    sectionOrder: {
      type: [String],
      default: ["hero", "features", "gallery", "contact"],
    },

    hero: {
      title: { type: String, default: "Build something beautiful" },
      subtitle: {
        type: String,
        default: "A mini-site powered by your chosen vibe.",
      },
      buttonText: { type: String, default: "Get Started" },
      buttonUrl: { type: String, default: "#" },
    },

    features: {
      type: [featureSchema],
      default: [
        { title: "Fast", description: "Built for speed and clarity." },
        { title: "Beautiful", description: "Thoughtful design tokens." },
        { title: "Responsive", description: "Made for every screen." },
      ],
    },

    gallery: {
      type: [galleryItemSchema],
      default: [
        { imageUrl: "https://picsum.photos/600/400?1", alt: "Gallery image 1" },
        { imageUrl: "https://picsum.photos/600/400?2", alt: "Gallery image 2" },
        { imageUrl: "https://picsum.photos/600/400?3", alt: "Gallery image 3" },
      ],
    },

    contact: {
      heading: { type: String, default: "Get in touch" },
      subtext: { type: String, default: "We'd love to hear from you." },
    },

    viewCount: {
      type: Number,
      default: 0,
    },

    publishedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Page || mongoose.model("Page", pageSchema);