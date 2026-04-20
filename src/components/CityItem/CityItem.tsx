import { Link } from 'react-router-dom';

import type { MouseEvent } from 'react';

import type { CityModel } from '@/contexts/city/CityContext';
import { useCityContext } from '@/contexts/city/useCityContext';

import styles from './CityItem.module.css';

const formatDate = (date: Date) =>
	new Intl.DateTimeFormat('en', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	}).format(new Date(date));

type Props = {
	city: CityModel;
};

function CityItem({ city }: Props) {
	const { currentCity, deleteCity } = useCityContext();

	const {
		cityName,
		date,
		emoji,
		id,
		position: { lat, lng },
	} = city;

	const isCurrentCity = currentCity?.id === id;

	const handleDeleteClick = (e: MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		if (id) deleteCity(id);
	};

	return (
		<li>
			<Link
				to={`${id}?lat=${lat}&lng=${lng}`}
				className={`${styles.cityItem} ${isCurrentCity && styles['cityItem--active']}`}
			>
				<span className={styles.emoji}>{emoji}</span>
				<h3 className={styles.name}>{cityName}</h3>
				<time className={styles.date}>{formatDate(date)}</time>
				<button className={styles.deleteBtn} onClick={handleDeleteClick}>
					&times;
				</button>
			</Link>
		</li>
	);
}

export default CityItem;
