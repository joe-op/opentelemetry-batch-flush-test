import React from 'react';
import { createRoot } from 'react-dom/client';
import LogForceFlushTest from './LogForceFlushTest';

window.addEventListener('DOMContentLoaded', () => {
	const root = createRoot(document.getElementById('react-test'));

	root.render(
		<React.StrictMode>
			<LogForceFlushTest />
		</React.StrictMode>
	);
});
