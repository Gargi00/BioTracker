import type {
  LoginRequestBody,
  LoginResponseBody,
  Medicine,
  MedicineCreateRequestBody
} from "../types/api-types";

async function parseJson<T>(resp: Response): Promise<T> {
  if (!resp.ok) {
    let message = `Request failed (${resp.status})`;
    try {
      const data = (await resp.json()) as { message?: string };
      if (data.message) message = data.message;
    } catch {
      // ignore parse error
    }
    throw new Error(message);
  }
  return (await resp.json()) as T;
}

export async function login(params: {
  apiBaseUrl: string;
  payload: LoginRequestBody;
}): Promise<LoginResponseBody> {
  const resp = await fetch(`${params.apiBaseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(params.payload)
  });
  return parseJson<LoginResponseBody>(resp);
}

export async function fetchInventory(params: {
  apiBaseUrl: string;
}): Promise<Medicine[]> {
  const resp = await fetch(`${params.apiBaseUrl}/api/inventory`);
  return parseJson<Medicine[]>(resp);
}

export async function createMedicine(params: {
  apiBaseUrl: string;
  token: string;
  payload: MedicineCreateRequestBody;
}): Promise<Medicine> {
  const resp = await fetch(`${params.apiBaseUrl}/api/inventory`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${params.token}`
    },
    body: JSON.stringify(params.payload)
  });
  return parseJson<Medicine>(resp);
}

