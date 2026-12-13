// URLs des backends : en dur en local, injectées par Aspire ensuite (VITE_*).
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5080";
export const ANOMALY_URL = import.meta.env.VITE_ANOMALY_URL ?? "http://localhost:8000";

export type DeviceStatus = "Online" | "Warning" | "Offline";

export interface Device {
  id: number;
  name: string;
  type: string;
  site: string;
  status: DeviceStatus;
  lastValue: number;
  unit: string;
  lastSeen: string;
  nominalMin: number;
  nominalMax: number;
  errorCount: number;
}

export interface Measurement {
  timestamp: string;
  value: number;
}

export interface DeviceError {
  code: string;
  message: string;
  timestamp: string;
}

export interface Anomaly {
  device_id: number;
  device_name: string;
  site: string;
  kind: string;
  timestamp: string;
  value: number | null;
  score: number;
  signals: string[];
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  if (!response.ok) {
    let detail = `${response.status} ${response.statusText}`;
    try {
      const body = await response.json();
      detail = body.detail ?? body.title ?? detail;
    } catch {
      /* corps non JSON */
    }
    throw new Error(detail);
  }
  return response.json() as Promise<T>;
}

// React → C#
export const getDevices = () => request<Device[]>(`${API_URL}/api/devices`);
export const getMeasurements = (id: number, hours = 72) =>
  request<Measurement[]>(`${API_URL}/api/devices/${id}/measurements?hours=${hours}`);
export const getErrors = (id: number) => request<DeviceError[]>(`${API_URL}/api/devices/${id}/errors`);
export const sendChat = (messages: ChatTurn[]) =>
  request<{ reply: string }>(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

// React → Python
export const detectAnomalies = (threshold: number) =>
  request<{ analyzedDevices: number; anomalies: Anomaly[] }>(`${ANOMALY_URL}/anomalies?threshold=${threshold}`);
