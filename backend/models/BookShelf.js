const mongoose = require("mongoose");

const bookShelfSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bookId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    authors: {
      type: [String],
      default: ["Unknown Author"],
    },
    image: {
      type: String,
      default: "https://via.placeholder.com/128x190?text=No+Cover",
    },
    shelf: {
      type: String,
      enum: ["to-be-read", "reading", "read"],
      required: true,
    },
  },
  { timestamps: true }
);

bookShelfSchema.index({ user: 1, bookId: 1 }, { unique: true });

module.exports = mongoose.model("BookShelf", bookShelfSchema);