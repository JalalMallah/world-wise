import type { ReactNode } from 'react';

import styles from './Button.module.css';

type Variant = 'primary' | 'back' | 'position';

type Props = {
	children: ReactNode;
	onClick?: () => void;
	variant?: Variant;
	type?: 'button' | 'submit' | 'reset';
};

const Button = ({
	children,
	onClick,
	variant = 'primary',
	type = 'button',
}: Props) => {
	return (
		<button
			onClick={onClick}
			className={`${styles.btn} ${styles[variant]}`}
			type={type}
		>
			{children}
		</button>
	);
};

export default Button;
