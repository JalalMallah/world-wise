import type { CountryModel } from '../CountryList/CountryList';

import styles from './CountryItem.module.css';

type Props = {
	country: CountryModel;
};

function CountryItem({ country }: Props) {
	return (
		<li className={styles.countryItem}>
			<span>{country.emoji}</span>
			<span>{country.country}</span>
		</li>
	);
}

export default CountryItem;
