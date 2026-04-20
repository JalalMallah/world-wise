import type { ReactNode } from 'react';

import { AuthProvider } from './contexts/auth/AuthProvider';
import { CityProvider } from './contexts/city/CityProvider';

type Props = {
	children: ReactNode;
};

const AppShell = ({ children }: Props) => {
	return (
		<AuthProvider>
			<CityProvider>{children}</CityProvider>
		</AuthProvider>
	);
};

export default AppShell;
