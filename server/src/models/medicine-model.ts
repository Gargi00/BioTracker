import mongoose, { Schema } from "mongoose";

export interface MedicineDocument extends mongoose.Document {
  batchId: string;
  name: string;
  expiryDate: Date;
  storageTemp: number;
}

const medicineSchema = new Schema<MedicineDocument>(
  {
    batchId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    storageTemp: { type: Number, required: true }
  },
  { timestamps: true }
);

export const MedicineModel = mongoose.model<MedicineDocument>(
  "Medicine",
  medicineSchema
);

