"""Détection d'anomalies sur des séries temporelles horaires.

Volontairement simple et sans dépendance (pas de numpy) : z-score glissant,
dérive de tendance, valeur figée, sortie de plage nominale et absence de données.
Chaque anomalie est accompagnée de signaux explicatifs lisibles.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from statistics import mean, pstdev

WINDOW = 24  # heures


@dataclass
class Anomaly:
    device_id: int
    device_name: str
    site: str
    kind: str
    timestamp: str
    value: float | None
    score: float
    signals: list[str] = field(default_factory=list)


def detect(device: dict, measurements: list[dict], z_threshold: float = 3.0) -> list[Anomaly]:
    values = [m["value"] for m in measurements]
    stamps = [m["timestamp"] for m in measurements]
    unit = device.get("unit", "")
    found: list[Anomaly] = []

    def add(kind: str, i: int | None, score: float, signals: list[str]) -> None:
        found.append(
            Anomaly(
                device_id=device["id"],
                device_name=device["name"],
                site=device["site"],
                kind=kind,
                timestamp=stamps[i] if i is not None else device.get("lastSeen", ""),
                value=values[i] if i is not None else None,
                score=round(score, 2),
                signals=signals,
            )
        )

    # 1. Pics : z-score par rapport aux 24 h précédentes
    for i in range(WINDOW, len(values)):
        window = values[i - WINDOW : i]
        sigma = pstdev(window) or 1e-6
        z = (values[i] - mean(window)) / sigma
        if abs(z) >= z_threshold:
            delta_pct = (values[i] - mean(window)) / (abs(mean(window)) or 1) * 100
            signals = [
                f"z-score {z:+.1f} (seuil ±{z_threshold})",
                f"{delta_pct:+.0f} % vs moyenne 24 h ({mean(window):.1f} {unit})",
            ]
            if not device["nominalMin"] <= values[i] <= device["nominalMax"]:
                signals.append(f"hors plage nominale [{device['nominalMin']} ; {device['nominalMax']}] {unit}")
            add("pic", i, abs(z), signals)

    # 2. Dérive : moyenne des dernières 24 h vs 24 h précédentes
    if len(values) >= 3 * WINDOW:
        recent, before = values[-WINDOW:], values[-2 * WINDOW : -WINDOW]
        baseline = values[: -2 * WINDOW]
        sigma = pstdev(baseline) or 1e-6
        shift = (mean(recent) - mean(before)) / sigma
        if abs(shift) >= 1.0:
            add(
                "dérive",
                len(values) - 1,
                abs(shift) * 2,
                [
                    f"moyenne 24 h : {mean(before):.1f} → {mean(recent):.1f} {unit}",
                    f"décalage de {shift:+.1f} écart-type",
                ],
            )

    # 3. Capteur figé : aucune variation sur les 12 dernières mesures
    tail = values[-12:]
    if len(tail) == 12 and max(tail) - min(tail) < 1e-9:
        add("capteur figé", len(values) - 1, 4.0, [f"valeur constante ({tail[0]} {unit}) depuis 12 h"])

    # 4. Absence de données
    if device.get("status") == "Offline" or not values:
        last_seen = device.get("lastSeen")
        signals = ["équipement hors ligne"]
        if last_seen:
            age_h = (datetime.now(timezone.utc) - datetime.fromisoformat(last_seen)).total_seconds() / 3600
            signals.append(f"dernière mesure il y a {age_h:.0f} h")
        add("absence de données", None, 5.0, signals)

    return found
