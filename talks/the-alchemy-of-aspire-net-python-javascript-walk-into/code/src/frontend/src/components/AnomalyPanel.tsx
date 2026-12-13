import { useState } from "react";
import { detectAnomalies, type Anomaly } from "../api";

export function AnomalyPanel({ onSelectDevice }: { onSelectDevice: (id: number) => void }) {
  const [threshold, setThreshold] = useState(3);
  const [anomalies, setAnomalies] = useState<Anomaly[] | null>(null);
  const [analyzed, setAnalyzed] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const result = await detectAnomalies(threshold);
      setAnomalies(result.anomalies);
      setAnalyzed(result.analyzedDevices);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const maxScore = Math.max(1, ...(anomalies ?? []).map((a) => a.score));

  return (
    <div className="card">
      <div className="detail-head">
        <h2>Détection d'anomalies</h2>
        <div className="controls">
          <label className="small muted">
            Seuil z
            <input
              type="number"
              min={1}
              max={10}
              step={0.5}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
            />
          </label>
          <button onClick={run} disabled={loading}>
            {loading ? "Analyse…" : "Lancer la détection"}
          </button>
        </div>
      </div>

      {error && <div className="banner">Moteur de détection injoignable : {error}</div>}
      {anomalies && (
        <p className="muted small">
          {anomalies.length} anomalie(s) sur {analyzed} équipements analysés
        </p>
      )}

      <ul className="anomalies">
        {anomalies?.map((a, i) => (
          <li key={i} onClick={() => onSelectDevice(a.device_id)}>
            <div className="anomaly-head">
              <span className="mono">{a.device_name}</span>
              <span className={`kind kind-${a.kind.replace(/\s/g, "-")}`}>{a.kind}</span>
              <span className="score">{a.score.toFixed(1)}</span>
            </div>
            <div className="score-bar">
              <div style={{ width: `${(a.score / maxScore) * 100}%` }} />
            </div>
            <ul className="signals">
              {a.signals.map((s, j) => (
                <li key={j}>{s}</li>
              ))}
            </ul>
            <span className="muted small">
              {a.site}
              {a.timestamp && ` · ${new Date(a.timestamp).toLocaleString("fr-BE")}`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
