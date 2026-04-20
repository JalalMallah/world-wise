import { type ReactNode, useCallback, useEffect, useReducer } from 'react';

import { CityContext, type CityContextValue, type CityModel } from './CityContext';

type Props = {
	children: ReactNode;
};

type State = {
	cities: CityModel[];
	isLoading: boolean;
	currentCity: CityModel | null;
	error: string;
};

type Action =
	| { type: 'loading' }
	| { type: 'city/loaded'; payload: CityModel }
	| { type: 'cities/loaded'; payload: CityModel[] }
	| { type: 'city/created'; payload: CityModel }
	| { type: 'city/deleted'; payload: number }
	| { type: 'rejected'; payload: string };

const BASE_URL = 'http://localhost:8888';

const initialState: State = {
	cities: [],
	isLoading: false,
	currentCity: null,
	error: '',
};

const reducer = (state: State, action: Action): State => {
	switch (action.type) {
		case 'loading':
			return { ...state, isLoading: true };

		case 'city/loaded':
			return { ...state, isLoading: false, currentCity: action.payload };

		case 'cities/loaded':
			return { ...state, isLoading: false, cities: action.payload };

		case 'city/created':
			return {
				...state,
				isLoading: false,
				cities: [...state.cities, action.payload],
				currentCity: action.payload,
			};

		case 'city/deleted':
			return {
				...state,
				isLoading: false,
				cities: state.cities.filter(city => city.id !== action.payload),
			};

		case 'rejected':
			return { ...state, isLoading: false, error: action.payload };

		default:
			throw new Error('Unknown action type');
	}
};

export const CityProvider = ({ children }: Props) => {
	const [state, dispatch] = useReducer(reducer, initialState);

	const { cities, currentCity, error, isLoading } = state;

	const getCity = useCallback(
		async (id: string) => {
			if (Number(id) === currentCity?.id) return;

			dispatch({ type: 'loading' });

			try {
				const response = await fetch(`${BASE_URL}/cities/${id}`);
				const data = await response.json();

				dispatch({ type: 'city/loaded', payload: data });
			} catch {
				dispatch({
					type: 'rejected',
					payload: 'there was an error loading the city...',
				});
			}
		},
		[currentCity?.id],
	);

	const createCity = async (newCity: CityModel) => {
		dispatch({ type: 'loading' });

		try {
			const response = await fetch(`${BASE_URL}/cities`, {
				method: 'POST',
				body: JSON.stringify(newCity),
				headers: {
					'Content-Type': 'application/json',
				},
			});
			const data = await response.json();

			dispatch({ type: 'city/created', payload: data });
		} catch {
			dispatch({
				type: 'rejected',
				payload: 'there was an error creating the city...',
			});
		}
	};

	const deleteCity = async (id: number) => {
		dispatch({ type: 'loading' });

		try {
			await fetch(`${BASE_URL}/cities/${id}`, {
				method: 'DELETE',
			});

			dispatch({ type: 'city/deleted', payload: id });
		} catch {
			dispatch({
				type: 'rejected',
				payload: 'there was an error deleting the city...',
			});
		}
	};

	useEffect(() => {
		const fetchCities = async () => {
			dispatch({ type: 'loading' });

			try {
				const response = await fetch(`${BASE_URL}/cities`);
				const data = await response.json();

				dispatch({ type: 'cities/loaded', payload: data });
			} catch {
				dispatch({
					type: 'rejected',
					payload: 'there was an error loading the cities...',
				});
			}
		};

		fetchCities();
	}, []);

	const value: CityContextValue = {
		cities,
		isLoading,
		currentCity,
		error,
		getCity,
		createCity,
		deleteCity,
	};

	return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
};
