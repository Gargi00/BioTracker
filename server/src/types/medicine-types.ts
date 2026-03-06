export interface Medicine {
  batchId: string;
  name: string;
  expiryDate: Date;
  storageTemp: number;
}

export interface MedicineCreateRequestBody {
  batchId: string;
  name: string;
  expiryDate: string;
  storageTemp: number;
}

