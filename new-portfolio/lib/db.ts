import mongoose from "mongoose";

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  // Read the URI when connecting, not at module load, so pages without a
  // database dependency can still be built and rendered without configuration.
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return null;
  }

  try {
    await mongoose.connect(uri);
    console.log("✅ Connected to MongoDB");
    return mongoose;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
}

export default connectDB;
