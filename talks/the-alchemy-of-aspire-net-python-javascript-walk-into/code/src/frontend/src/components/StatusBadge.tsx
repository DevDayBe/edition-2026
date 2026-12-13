import type { DeviceStatus } from "../api";

const labels: Record<DeviceStatus, string> = {
  Online: "En ligne",
  Warning: "Alerte",
  Offline: "Hors ligne",
};

export function StatusBadge({ status }: { status: DeviceStatus }) {
  return <span className={`badge badge-${status.toLowerCase()}`}>{labels[status]}</span>;
}
