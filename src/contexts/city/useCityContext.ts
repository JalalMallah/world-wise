import { useContext } from 'react';

import { CityContext } from './CityContext';

export const useCityContext = () => {
	const value = useContext(CityContext);

	if (!value) {
		throw new Error('useCityContext must be used inside CityProvider');
	}

	return value;
};
