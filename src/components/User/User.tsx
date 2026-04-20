import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { useAuthContext } from '@/contexts/auth/useAuthContext';

import styles from './User.module.css';

function User() {
	const navigate = useNavigate();
	const { user, logout } = useAuthContext();

	const handleLogoutClick = () => {
		logout();
		navigate(ROUTES.HOME);
	};

	return (
		<div className={styles.user}>
			<img src={user?.avatar} alt={user?.name} />
			<span>Welcome, {user?.name}</span>
			<button onClick={handleLogoutClick}>Logout</button>
		</div>
	);
}

export default User;
