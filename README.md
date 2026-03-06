## Gargi Sharma MERN Assessment

Secure medical inventory portal with:
- **Public** `GET /api/inventory` to view all items
- **Protected** `POST /api/inventory` (requires JWT)
- **Safety flag**: items with `storageTemp > 25°C` show **High Temp Warning**

### Tech
- **Backend**: Node.js + TypeScript + Express + MongoDB (Mongoose), MVC structure
- **Frontend**: React 19 + TypeScript (Times New Roman typography)
- **DevOps**: Docker Compose + persistent Mongo volume

## Quick start (Docker)

1. From the repo root:

```bash
docker compose up --build
```

2. Open:
- **Frontend**: `http://localhost:8080`
- **Backend health**: `http://localhost:3001/api/health`

### MongoDB persistence

Mongo uses the named volume `mongo_data`, so data persists even if containers are removed.

## Test the protected route

### 1) Login to get a JWT

Using `curl`:

```bash
curl -s -X POST http://localhost:3001/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

The response is:

```json
{ "token": "..." }
```

### 2) Call the protected POST /api/inventory

Replace `YOUR_TOKEN`:

```bash
curl -s -X POST http://localhost:3001/api/inventory ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer YOUR_TOKEN" ^
  -d "{\"batchId\":\"BATCH-0001\",\"name\":\"Insulin\",\"expiryDate\":\"2027-12-31\",\"storageTemp\":28}"
```

### 3) Verify it appears via the public route

```bash
curl -s http://localhost:3001/api/inventory
```

## Run locally (without Docker)

### Backend

1. Create `server/.env` from `server/.env.example` and set values.
2. Ensure MongoDB is running.
3. Start the server:

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Optional API override:
- Set `VITE_API_URL` to the backend base URL (default is `http://localhost:3001`).

