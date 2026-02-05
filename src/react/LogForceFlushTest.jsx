import React, { useEffect, useState } from 'react';
import Button from './Button';
import * as logsAPI from '@opentelemetry/api-logs';
import {
	BatchLogRecordProcessor,
	LoggerProvider
} from '@opentelemetry/sdk-logs';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';

function LogForceFlushTest() {
	useEffect(() => {
		const headers = {};
		const url = 'http://localhost:8080/api/logs';
		const exporter = new OTLPLogExporter({
			headers,
			url
		});
		const loggerProvider = new LoggerProvider({
			processors: [new BatchLogRecordProcessor(exporter)]
		});

		logsAPI.logs.setGlobalLoggerProvider(loggerProvider);
	}, []);

	return (
		<div>
			<h2>BatchLogRecordProcessor forceFlush test</h2>

			<Button
				onClick={() => {
					const logger = logsAPI.logs.getLogger('reacttest');
					console.log('Logging test message');
					logger.emit({
						severity: logsAPI.SeverityNumber.INFO,
						body: 'Test message'
					});
				}}
			/>
		</div>
	);
}

export default LogForceFlushTest;
