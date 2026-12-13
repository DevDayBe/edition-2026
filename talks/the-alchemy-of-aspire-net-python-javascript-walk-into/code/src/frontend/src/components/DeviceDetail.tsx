import { useEffect, useState } from "react";
import { getErrors, getMeasurements, type Device, type DeviceError, type Measurement } from "../api";
import { Sparkline } from "./Sparkline";
import { StatusBadge } from "./StatusBadge";

export function DeviceDetail({ device }: { device: Device }) {
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [errors, setErrors] = useState<DeviceError[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getMeasurements(device.id, 72), getErrors(device.id)])
      .then(([m, e]) => {
        if (!cancelled) {
          setMeasurements(m);
          setErrors(e);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMeasurements([]);
          setErrors([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [device.id]);

  return (
    <div className="card">
      <div className="detail-head">
        <h2 className="mono">{device.name}</h2>
        <StatusBadge status={device.status} />
      </div>
      <p className="muted">
        {device.type} · {device.site} · plage nominale {device.nominalMin}–{device.nominalMax} {device.unit}
      </p>
      <Sparkline data={measurements} min={device.nominalMin} max={device.nominalMax} unit={device.unit} />
      <p className="muted small">72 dernières heures</p>
      {errors.length > 0 && (
        <ul className="errors">
          {errors.map((e, i) => (
            <li key={i}>
              <span className="mono">{e.code}</span> {e.message}
              <span className="muted small"> · {new Date(e.timestamp).toLocaleString("fr-BE")}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
