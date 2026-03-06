import { useState } from "react";
import type { MedicineCreateRequestBody } from "../types/api-types";

export interface MedicineFormProps {
  disabled: boolean;
  onCreate: (payload: MedicineCreateRequestBody) => Promise<void>;
}

export function MedicineForm(props: MedicineFormProps) {
  const [batchId, setBatchId] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [expiryDate, setExpiryDate] = useState<string>("");
  const [storageTemp, setStorageTemp] = useState<string>("2");
  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  async function submit(): Promise<void> {
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const temp = Number(storageTemp);
      if (!Number.isFinite(temp)) {
        throw new Error("Storage temperature must be a number.");
      }
      if (!expiryDate) {
        throw new Error("Expiry date is required.");
      }

      await props.onCreate({
        batchId: batchId.trim(),
        name: name.trim(),
        expiryDate,
        storageTemp: temp
      });

      setSuccess("Record created.");
      setBatchId("");
      setName("");
      setExpiryDate("");
      setStorageTemp("2");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Create failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div className="panel__head">
        <div className="panel__title">Add Inventory Record</div>
        {props.disabled ? (
          <span className="badge badge--danger">JWT required</span>
        ) : (
          <span className="badge badge--ok">Authorized</span>
        )}
      </div>

      {error ? <div className="alert alert--error">{error}</div> : null}
      {success ? <div className="alert alert--ok">{success}</div> : null}

      <div className="form-grid">
        <label className="field">
          <span className="field__label">Batch ID (unique)</span>
          <input
            className="input"
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            placeholder="e.g. BATCH-0001"
            disabled={props.disabled || busy}
          />
        </label>

        <label className="field">
          <span className="field__label">Name</span>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Insulin"
            disabled={props.disabled || busy}
          />
        </label>

        <label className="field">
          <span className="field__label">Expiry Date</span>
          <input
            className="input"
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            disabled={props.disabled || busy}
          />
        </label>

        <label className="field">
          <span className="field__label">Storage Temp (°C)</span>
          <input
            className="input"
            inputMode="decimal"
            value={storageTemp}
            onChange={(e) => setStorageTemp(e.target.value)}
            placeholder="e.g. 4"
            disabled={props.disabled || busy}
          />
        </label>
      </div>

      <div className="row">
        <button
          className="btn"
          onClick={() => void submit()}
          disabled={props.disabled || busy}
        >
          {busy ? "Submitting…" : "Create"}
        </button>
      </div>
    </div>
  );
}

