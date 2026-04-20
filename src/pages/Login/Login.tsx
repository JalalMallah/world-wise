import { type SubmitEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, PageNav } from '@/components';
import { ROUTES } from '@/constants';
import { useAuthContext } from '@/contexts/auth/useAuthContext';

import styles from './Login.module.css';

export default function Login() {
	const { login, isAuthenticated } = useAuthContext();
	const navigate = useNavigate();

	// PRE-FILL FOR DEV PURPOSES
	const [email, setEmail] = useState('jack@example.com');
	const [password, setPassword] = useState('0000');

	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!email || !password) return;

		login(email, password);
	};

	useEffect(() => {
		if (isAuthenticated) navigate(ROUTES.APP, { replace: true });
	}, [isAuthenticated, navigate]);

	return (
		<main className={styles.login}>
			<PageNav />

			<form className={styles.form} onSubmit={handleSubmit}>
				<div className={styles.row}>
					<label htmlFor='email'>Email address</label>
					<input
						type='email'
						id='email'
						onChange={e => setEmail(e.target.value)}
						value={email}
					/>
				</div>

				<div className={styles.row}>
					<label htmlFor='password'>Password</label>
					<input
						type='password'
						id='password'
						onChange={e => setPassword(e.target.value)}
						value={password}
					/>
				</div>

				<div>
					<Button type='submit'>Login</Button>
				</div>
			</form>
		</main>
	);
}
