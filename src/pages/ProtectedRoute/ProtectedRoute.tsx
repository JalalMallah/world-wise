import { type ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { useAuthContext } from '@/contexts/auth/useAuthContext';

type Props = {
	children: ReactNode;
};

function ProtectedRoute({ children }: Props) {
	const { isAuthenticated } = useAuthContext();
	const navigate = useNavigate();

	useEffect(() => {
		if (!isAuthenticated) navigate(ROUTES.HOME);
	}, [isAuthenticated, navigate]);

	return <>{isAuthenticated ? children : null}</>;
}

export default ProtectedRoute;
