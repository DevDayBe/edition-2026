import type { Measurement } from "../api";

interface Props {
  data: Measurement[];
  min: number;
  max: number;
  unit: string;
}

const W = 600;
const H = 140;
const PAD = 8;

/** Courbe SVG sans dépendance, avec la plage nominale en fond. */
export function Sparkline({ data, min, max, unit }: Props) {
  if (data.length < 2) {
    return <div className="spark-empty muted">Pas de mesures</div>;
  }

  const values = data.map((d) => d.value);
  const lo = Math.min(min, ...values);
  const hi = Math.max(max, ...values);
  const x = (i: number) => PAD + (i / (data.length - 1)) * (W - 2 * PAD);
  const y = (v: number) => H - PAD - ((v - lo) / (hi - lo || 1)) * (H - 2 * PAD);
  const path = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  const last = data[data.length - 1];

  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Mesures, dernière valeur ${last.value} ${unit}`}>
      <rect className="spark-band" x={PAD} width={W - 2 * PAD} y={y(max)} height={Math.max(0, y(min) - y(max))} />
      <path className="spark-line" d={path} />
      <circle className="spark-dot" cx={x(data.length - 1)} cy={y(last.value)} r={4} />
    </svg>
  );
}
