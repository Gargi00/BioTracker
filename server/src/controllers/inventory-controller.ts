import type { Request, Response } from "express";
import { MedicineModel } from "../models/medicine-model";
import type { MedicineCreateRequestBody } from "../types/medicine-types";

export async function getInventoryController(
  _req: Request,
  res: Response
): Promise<void> {
  const items = await MedicineModel.find().sort({ createdAt: -1 }).lean();
  res.json(items);
}

export async function createInventoryController(
  req: Request<unknown, unknown, MedicineCreateRequestBody>,
  res: Response
): Promise<void> {
  const { batchId, name, expiryDate, storageTemp } = req.body;

  if (!batchId || !name || !expiryDate || storageTemp === undefined) {
    res.status(400).json({ message: "Missing required fields" });
    return;
  }

  const medicine = await MedicineModel.create({
    batchId,
    name,
    expiryDate: new Date(expiryDate),
    storageTemp
  });

  res.status(201).json(medicine);
}

