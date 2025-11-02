import mongoose from "mongoose";

const connect = async () => {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) {
    console.error("Missing MongoDB connection string. Set MONGODB_URI or MONGO_URI in your .env");
    return;
  }

  // Safe, short log to help debugging without printing secrets
  const preview = uri.length > 60 ? uri.slice(0, 40) + "..." : uri;
  console.log("Loaded MongoDB URI:", preview);

  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    throw new Error('Invalid MongoDB connection string. It must start with "mongodb://" or "mongodb+srv://".');
  }

  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("COULD NOT CONNECT TO DB", err.message || err);
    throw err;
  }
};

export default connect;