export interface Medicine {
  _id: string;
  batchId: string;
  name: string;
  expiryDate: string;
  storageTemp: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginRequestBody {
  username: string;
  password: string;
}

export interface LoginResponseBody {
  token: string;
}

export interface MedicineCreateRequestBody {
  batchId: string;
  name: string;
  expiryDate: string;
  storageTemp: number;
}

