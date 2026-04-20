import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import AppRouter from './AppRouter.tsx';
import AppShell from './AppShell.tsx';

import './index.css';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<AppShell>
			<AppRouter />
		</AppShell>
	</StrictMode>,
);
