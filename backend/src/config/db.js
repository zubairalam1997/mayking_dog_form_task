const mongoose = require("mongoose");

const MAX_RETRIES = Number(process.env.DB_CONNECT_RETRIES || 5);
const RETRY_DELAY_MS = Number(process.env.DB_CONNECT_RETRY_DELAY_MS || 3000);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env.");
  }

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log("MongoDB connected");
      return;
    } catch (error) {
      console.error(`MongoDB connection failed (${attempt}/${MAX_RETRIES}): ${error.message}`);

      if (attempt === MAX_RETRIES) {
        throw error;
      }

      await delay(RETRY_DELAY_MS);
    }
  }
};

module.exports = connectDB;
