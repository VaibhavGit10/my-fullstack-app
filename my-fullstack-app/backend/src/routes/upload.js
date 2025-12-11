const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const auth = require("../middleware/auth");
const Item = require("../models/Item");

const router = express.Router();

const uploadsDir = path.join(__dirname, "..", "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const name = `${Date.now()}-${file.originalname.replace(/\\s+/g, "_")}`;
    cb(null, name);
  }
});

const upload = multer({ storage, limits: { fileSize: 200 * 1024 * 1024 } });

router.post("/", auth, upload.single("file"), async (req, res) => {
  try {
    const { title, description } = req.body;
    const fileMeta = req.file ? {
      path: req.file.path,
      originalName: req.file.originalname,
      size: req.file.size,
      contentType: req.file.mimetype
    } : null;

    const item = await Item.create({
      title: title || (req.file && req.file.originalname) || "untitled",
      description,
      owner: req.userId,
      file: fileMeta
    });

    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed" });
  }
});

module.exports = router;
