import { useCityContext } from '@/contexts/city/useCityContext';
import { CountryItem } from '../CountryItem';
import { Message } from '../Message';
import { Spinner } from '../Spinner';

import styles from './CountryList.module.css';

export type CountryModel = {
	country: string;
	emoji: string;
};

const CountryList = () => {
	const { cities, isLoading } = useCityContext();

	if (isLoading) return <Spinner />;

	if (cities.length === 0)
		return (
			<Message message='Add your first city by clicking on a city on the map' />
		);

	const countries = cities.reduce((arr: CountryModel[], city) => {
		if (!arr.map(item => item.country).includes(city.country)) {
			return [...arr, { country: city.country, emoji: city.emoji }];
		} else {
			return arr;
		}
	}, []);

	return (
		<ul className={styles.countryList}>
			{countries.map(country => (
				<CountryItem key={country.country} country={country} />
			))}
		</ul>
	);
};

export default CountryList;
