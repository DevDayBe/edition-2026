"""OpenTelemetry pour FastAPI + httpx.

Ne fait rien si OTEL_EXPORTER_OTLP_ENDPOINT n'est pas défini : le service tourne
seul sans configuration. Sous Aspire, l'endpoint OTLP du dashboard est injecté
automatiquement, ainsi que OTEL_SERVICE_NAME.
"""

from __future__ import annotations

import logging
import os

from fastapi import FastAPI


def configure(app: FastAPI) -> None:
    if not os.getenv("OTEL_EXPORTER_OTLP_ENDPOINT"):
        logging.getLogger(__name__).info("OpenTelemetry désactivé (pas d'OTEL_EXPORTER_OTLP_ENDPOINT)")
        return

    from opentelemetry import trace
    from opentelemetry._logs import set_logger_provider
    from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor
    from opentelemetry.instrumentation.httpx import HTTPXClientInstrumentor
    from opentelemetry.sdk._logs import LoggerProvider, LoggingHandler
    from opentelemetry.sdk._logs.export import BatchLogRecordProcessor
    from opentelemetry.sdk.resources import Resource
    from opentelemetry.sdk.trace import TracerProvider
    from opentelemetry.sdk.trace.export import BatchSpanProcessor

    # Aspire utilise OTLP/gRPC par défaut ; OTEL_EXPORTER_OTLP_PROTOCOL permet de passer en http/protobuf.
    if os.getenv("OTEL_EXPORTER_OTLP_PROTOCOL", "grpc") == "grpc":
        from opentelemetry.exporter.otlp.proto.grpc._log_exporter import OTLPLogExporter
        from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
    else:
        from opentelemetry.exporter.otlp.proto.http._log_exporter import OTLPLogExporter
        from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter

    resource = Resource.create({"service.name": os.getenv("OTEL_SERVICE_NAME", "anomaly-detector")})

    tracer_provider = TracerProvider(resource=resource)
    tracer_provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter()))
    trace.set_tracer_provider(tracer_provider)

    logger_provider = LoggerProvider(resource=resource)
    logger_provider.add_log_record_processor(BatchLogRecordProcessor(OTLPLogExporter()))
    set_logger_provider(logger_provider)
    logging.getLogger().addHandler(LoggingHandler(level=logging.INFO, logger_provider=logger_provider))

    FastAPIInstrumentor.instrument_app(app)
    HTTPXClientInstrumentor().instrument()  # propage le contexte de trace vers l'API C#
