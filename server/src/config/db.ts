import mongoose from "mongoose";

export async function connectDb(mongoUri: string): Promise<void> {
  await mongoose.connect(mongoUri);
}

