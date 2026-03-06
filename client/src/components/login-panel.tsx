import { useState } from "react";
import type { LoginRequestBody } from "../types/api-types";

export interface LoginPanelProps {
  token: string;
  onLogin: (payload: LoginRequestBody) => Promise<void>;
}

export function LoginPanel(props: LoginPanelProps) {
  const [username, setUsername] = useState<string>("admin");
  const [password, setPassword] = useState<string>("admin123");
  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function submit(): Promise<void> {
    setBusy(true);
    setError("");
    try {
      await props.onLogin({ username, password });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div className="panel__head">
        <div className="panel__title">Staff Login</div>
        {props.token ? <span className="badge badge--ok">Authenticated</span> : null}
      </div>

      {error ? <div className="alert alert--error">{error}</div> : null}

      <div className="form-grid">
        <label className="field">
          <span className="field__label">Username</span>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            disabled={busy || Boolean(props.token)}
          />
        </label>
        <label className="field">
          <span className="field__label">Password</span>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            disabled={busy || Boolean(props.token)}
          />
        </label>
      </div>

      <div className="row">
        <button
          className="btn"
          onClick={() => void submit()}
          disabled={busy || Boolean(props.token)}
        >
          {busy ? "Signing in…" : "Login"}
        </button>
      </div>
    </div>
  );
}

