const { BatchSpanProcessor } = require('@opentelemetry/sdk-trace-base');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
import {
  WebTracerProvider,
} from '@opentelemetry/sdk-trace-web';
import { DocumentLoad } from '@opentelemetry/plugin-document-load';
import { registerInstrumentations } from '@opentelemetry/instrumentation';

export const _initialize = function() {
  const traceExporter = new OTLPTraceExporter({
    url: 'localhost:4317'
  });
  const provider = new WebTracerProvider({
    spanProcessors: [new BatchSpanProcessor(traceExporter)]
  });

  provider.register({});

  // Registering instrumentations / plugins
  registerInstrumentations({
    instrumentations: [
      new DocumentLoad(),
    ],
  });
};
