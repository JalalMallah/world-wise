import { createContext } from 'react';

export type CityModel = {
	id?: number;
	cityName: string;
	country: string;
	emoji: string;
	date: Date;
	notes?: string;
	position: {
		lat: number;
		lng: number;
	};
};

export type CityContextValue = {
	cities: CityModel[];
	isLoading: boolean;
	currentCity: CityModel | null;
	error: string;
	getCity: (id: string) => void;
	createCity: (newCity: CityModel) => void;
	deleteCity: (id: number) => void;
};

export const CityContext = createContext<CityContextValue | null>(null);
