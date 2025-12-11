const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  file: {
    path: String,
    originalName: String,
    size: Number,
    contentType: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Item", ItemSchema);
