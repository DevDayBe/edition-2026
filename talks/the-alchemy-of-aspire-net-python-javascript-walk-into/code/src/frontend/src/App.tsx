import { useEffect, useMemo, useState } from "react";
import { getDevices, type Device } from "./api";
import { DeviceTable } from "./components/DeviceTable";
import { DeviceDetail } from "./components/DeviceDetail";
import { AnomalyPanel } from "./components/AnomalyPanel";
import { ChatPanel } from "./components/ChatPanel";

export default function App() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    getDevices()
      .then(setDevices)
      .catch((e: Error) => setError(e.message));
  }, []);

  const selected = useMemo(() => devices.find((d) => d.id === selectedId) ?? null, [devices, selectedId]);
  const counts = useMemo(
    () => ({
      Online: devices.filter((d) => d.status === "Online").length,
      Warning: devices.filter((d) => d.status === "Warning").length,
      Offline: devices.filter((d) => d.status === "Offline").length,
    }),
    [devices],
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Parc IoT</h1>
          <p className="subtitle">Mons · Bruxelles · Liège</p>
        </div>
        <div className="kpis">
          <Kpi label="En ligne" value={counts.Online} tone="ok" />
          <Kpi label="Alerte" value={counts.Warning} tone="warn" />
          <Kpi label="Hors ligne" value={counts.Offline} tone="down" />
        </div>
      </header>

      {error && <div className="banner">API du parc injoignable : {error}</div>}

      <main className="layout">
        <section className="column">
          <DeviceTable devices={devices} selectedId={selectedId} onSelect={setSelectedId} />
          {selected && <DeviceDetail device={selected} />}
        </section>
        <section className="column">
          <AnomalyPanel onSelectDevice={setSelectedId} />
          <ChatPanel />
        </section>
      </main>
    </div>
  );
}

function Kpi({ label, value, tone }: { label: string; value: number; tone: "ok" | "warn" | "down" }) {
  return (
    <div className={`kpi kpi-${tone}`}>
      <span className="kpi-value">{value}</span>
      <span className="kpi-label">{label}</span>
    </div>
  );
}
