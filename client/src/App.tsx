import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import type {
  LoginRequestBody,
  Medicine,
  MedicineCreateRequestBody
} from "./types/api-types";
import {
  createMedicine,
  fetchInventory,
  login
} from "./api/inventory-api";
import { InventoryTable } from "./components/inventory-table";
import { MedicineForm } from "./components/medicine-form";
import { LoginPanel } from "./components/login-panel";

const TOKEN_STORAGE_KEY = "medical_inventory_jwt";

export default function App() {
  const apiBaseUrl = useMemo(() => {
    const value = import.meta.env.VITE_API_URL as string | undefined;
    return value?.trim() ? value.trim() : "http://localhost:3001";
  }, []);

  const [items, setItems] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [token, setToken] = useState<string>(() => {
    const saved = localStorage.getItem(TOKEN_STORAGE_KEY);
    return saved ?? "";
  });

  const refresh = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchInventory({ apiBaseUrl });
      setItems(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load inventory");
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  function handleTokenChange(nextToken: string): void {
    setToken(nextToken);
    if (nextToken) {
      localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }

  async function handleLogin(payload: LoginRequestBody): Promise<void> {
    setError("");
    const resp = await login({ apiBaseUrl, payload });
    handleTokenChange(resp.token);
  }

  async function handleCreate(payload: MedicineCreateRequestBody): Promise<void> {
    setError("");
    if (!token) {
      setError("Login required to add inventory records.");
      return;
    }
    await createMedicine({ apiBaseUrl, token, payload });
    await refresh();
  }

  return (
    <div className="page">
      <header className="header">
        <div className="header__title">
          <div className="header__kicker">Executive Dashboard</div>
          <h1 className="header__h1">Sensitive Supply Inventory</h1>
          <div className="header__subtitle">
            Items above 25°C are flagged for safety review.
          </div>
        </div>
        <div className="header__actions">
          <button className="btn btn--secondary" onClick={() => void refresh()}>
            Refresh
          </button>
          {token ? (
            <button
              className="btn btn--ghost"
              onClick={() => handleTokenChange("")}
            >
              Logout
            </button>
          ) : null}
        </div>
      </header>

      <main className="grid">
        <section className="card">
          <h2 className="card__title">Inventory</h2>
          {error ? <div className="alert alert--error">{error}</div> : null}
          {loading ? (
            <div className="muted">Loading…</div>
          ) : (
            <InventoryTable items={items} />
          )}
        </section>

        <section className="card">
          <h2 className="card__title">Secure Actions</h2>
          <div className="stack">
            <LoginPanel onLogin={handleLogin} token={token} />
            <MedicineForm onCreate={handleCreate} disabled={!token} />
          </div>
        </section>
      </main>

      <footer className="footer muted">
        API base URL: <code>{apiBaseUrl}</code>
      </footer>
    </div>
  );
}
