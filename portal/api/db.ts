/* MongoDB connection singleton — safe to import from multiple places.
   Uses the MONGODB_URI env var; throws clearly if missing when connectDB() is called. */
import mongoose from "mongoose";

let cached = (global as unknown as { _mongooseConn?: typeof mongoose.connection })._mongooseConn;

export async function connectDB() {
  const URI = process.env.MONGODB_URI;
  if (!URI) throw new Error("MONGODB_URI environment variable is not set.");

  if (cached && cached.readyState === 1) return cached;
  await mongoose.connect(URI, { dbName: "rsm" });
  cached = mongoose.connection;
  (global as unknown as { _mongooseConn?: typeof mongoose.connection })._mongooseConn = cached;
  return cached;
}
