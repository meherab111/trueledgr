import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import './assets/css/styles.css';
import './assets/scss/global.scss';

import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>
);
