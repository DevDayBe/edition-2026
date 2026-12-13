"""Moteur de détection d'anomalies du parc IoT.

Flux : React → (ce service) → API C# (historique des mesures) → anomalies, scores
et signaux explicatifs renvoyés à React.
"""

from __future__ import annotations

import asyncio
import logging
import os
from contextlib import asynccontextmanager
from dataclasses import asdict

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

import telemetry
from detection import detect

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("anomaly-detector")

# URL de l'API C# : en dur en local, injectée par Aspire ensuite.
IOT_API_URL = os.getenv("IOT_API_URL", "http://localhost:5080").rstrip("/")


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = httpx.AsyncClient(base_url=IOT_API_URL, timeout=10.0)
    logger.info("API du parc IoT : %s", IOT_API_URL)
    yield
    await app.state.http.aclose()


app = FastAPI(title="Anomaly detector", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
telemetry.configure(app)


async def _analyze(http: httpx.AsyncClient, device: dict, hours: int, threshold: float):
    response = await http.get(f"/api/devices/{device['id']}/measurements", params={"hours": hours})
    response.raise_for_status()
    return detect(device, response.json(), threshold)


async def _devices(http: httpx.AsyncClient) -> list[dict]:
    try:
        response = await http.get("/api/devices")
        response.raise_for_status()
    except httpx.HTTPError as exc:
        logger.error("API du parc IoT injoignable (%s) : %s", IOT_API_URL, exc)
        raise HTTPException(status_code=502, detail=f"API du parc IoT injoignable : {IOT_API_URL}") from exc
    return response.json()


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/anomalies")
async def anomalies(
    hours: int = Query(168, ge=24, le=720),
    threshold: float = Query(3.0, ge=1.0, le=10.0),
):
    http: httpx.AsyncClient = app.state.http
    devices = await _devices(http)
    results = await asyncio.gather(*(_analyze(http, d, hours, threshold) for d in devices))
    found = sorted((a for r in results for a in r), key=lambda a: a.score, reverse=True)
    logger.info("%d anomalies détectées sur %d équipements", len(found), len(devices))
    return {"analyzedDevices": len(devices), "anomalies": [asdict(a) for a in found]}


@app.get("/anomalies/{device_id}")
async def device_anomalies(device_id: int, hours: int = Query(168, ge=24, le=720), threshold: float = 3.0):
    http: httpx.AsyncClient = app.state.http
    device = next((d for d in await _devices(http) if d["id"] == device_id), None)
    if device is None:
        raise HTTPException(status_code=404, detail="Équipement introuvable")
    return {"anomalies": [asdict(a) for a in await _analyze(http, device, hours, threshold)]}
