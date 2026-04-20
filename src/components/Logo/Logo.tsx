import { Link } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';

import styles from './Logo.module.css';

function Logo() {
	return (
		<Link to={ROUTES.HOME}>
			<img src='/logo.png' alt='WorldWise logo' className={styles.logo} />
		</Link>
	);
}

export default Logo;
