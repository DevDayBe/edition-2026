import type { Device } from "../api";
import { StatusBadge } from "./StatusBadge";

interface Props {
  devices: Device[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function DeviceTable({ devices, selectedId, onSelect }: Props) {
  return (
    <div className="card">
      <h2>Équipements</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Type</th>
              <th>Site</th>
              <th>Statut</th>
              <th className="num">Dernière valeur</th>
              <th className="num">Erreurs</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((d) => (
              <tr
                key={d.id}
                className={d.id === selectedId ? "selected" : undefined}
                onClick={() => onSelect(d.id)}
              >
                <td className="mono">{d.name}</td>
                <td>{d.type}</td>
                <td>{d.site}</td>
                <td>
                  <StatusBadge status={d.status} />
                </td>
                <td className="num">
                  {d.lastValue} {d.unit}
                </td>
                <td className="num">{d.errorCount || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
