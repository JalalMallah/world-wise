import { NavLink } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';

import styles from './AppNav.module.css';

const AppNav = () => {
	return (
		<nav className={styles.nav}>
			<ul>
				<li>
					<NavLink to={ROUTES.CITIES}>Cities</NavLink>
				</li>
				<li>
					<NavLink to={ROUTES.COUNTRIES}>Countries</NavLink>
				</li>
			</ul>
		</nav>
	);
};

export default AppNav;
