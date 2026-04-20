import { createContext } from 'react';

export type User = {
	name: string;
	email: string;
	password: string;
	avatar: string;
};

export type AuthContextValue = {
	user: User | null;
	isAuthenticated: boolean;
	login: (email: string, password: string) => void;
	logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
