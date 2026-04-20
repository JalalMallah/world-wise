import { useCityContext } from '@/contexts/city/useCityContext';
import { CityItem } from '../CityItem';
import { Message } from '../Message';
import { Spinner } from '../Spinner';

import styles from './CityList.module.css';

const messageText = 'Add your first city by clicking on a city on the map';

const CityList = () => {
	const { cities, isLoading } = useCityContext();

	if (isLoading) return <Spinner />;

	if (cities.length === 0) {
		return <Message message={messageText} />;
	}
	return (
		<ul className={styles.cityList}>
			{cities.map(city => (
				<CityItem key={city.id} city={city} />
			))}
		</ul>
	);
};

export default CityList;
