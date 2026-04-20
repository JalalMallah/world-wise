import { type ReactNode, useReducer } from 'react';

import { AuthContext, type AuthContextValue, type User } from './AuthContext';

type Props = {
	children: ReactNode;
};

type Action = { type: 'login'; payload: User } | { type: 'logout' };

type State = Pick<AuthContextValue, 'user' | 'isAuthenticated'>;

const initialState: State = {
	user: null,
	isAuthenticated: false,
};

const FAKE_USER = {
	name: 'Jack',
	email: 'jack@example.com',
	password: '0000',
	avatar: 'https://i.pravatar.cc/100?u=zz',
};

const reducer = (state: State, action: Action) => {
	switch (action.type) {
		case 'login':
			return { ...state, user: action.payload, isAuthenticated: true };

		case 'logout':
			return { ...state, user: null, isAuthenticated: false };

		default:
			throw new Error('Unknown action type');
	}
};

export function AuthProvider({ children }: Props) {
	const [state, dispatch] = useReducer(reducer, initialState);

	const { user, isAuthenticated } = state;

	const login = (email: string, password: string) => {
		if (email === FAKE_USER.email && password === FAKE_USER.password) {
			dispatch({ type: 'login', payload: FAKE_USER });
		}
	};

	const logout = () => dispatch({ type: 'logout' });

	const value: AuthContextValue = {
		user,
		isAuthenticated,
		login,
		logout,
	};

	return <AuthContext value={value}>{children}</AuthContext>;
}
