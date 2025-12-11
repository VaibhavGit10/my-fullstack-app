/* src/config/db.js */
const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn("MONGO_URI not set — skipping DB connection (set MONGO_URI in .env to enable).");
    return;
  }

  try {
    await mongoose.connect(uri, {
      // options are optional with recent mongoose versions
    });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
};
