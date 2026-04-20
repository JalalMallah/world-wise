import { NavLink } from 'react-router-dom';

import { ROUTES } from '../../constants/routes';
import { Logo } from '../Logo';

import styles from './PageNav.module.css';

const PageNav = () => {
	return (
		<nav className={styles.nav}>
			<Logo />

			<ul>
				<li>
					<NavLink to={ROUTES.PRICING}>Pricing</NavLink>
				</li>
				<li>
					<NavLink to={ROUTES.PRODUCT}>Product</NavLink>
				</li>
				<li>
					<NavLink to={ROUTES.LOGIN} className={styles.ctaLink}>
						Log In
					</NavLink>
				</li>
			</ul>
		</nav>
	);
};

export default PageNav;
