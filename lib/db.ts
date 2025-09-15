// db.ts
// MongoDB connection setup
import mongoose from 'mongoose';

declare global {
  // eslint-disable-next-line no-var
  var _mongoose: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}


const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error('Please define MONGODB_URI in .env.local');


const cached: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } =
globalThis._mongoose || { conn: null, promise: null };


if (!globalThis._mongoose) globalThis._mongoose = cached;


export async function dbConnect() {
if (cached.conn) return cached.conn;
if (!cached.promise) {
cached.promise = mongoose.connect(MONGODB_URI!);
}
cached.conn = await cached.promise;
return cached.conn;
}


export default dbConnect;