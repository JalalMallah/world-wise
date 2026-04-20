// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { type SubmitEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DatePicker from 'react-datepicker';

import { BackButton, Button, Message, Spinner } from '@/components';
import { ROUTES } from '@/constants';
import { useCityContext } from '@/contexts/city/useCityContext';
import { useUrlPosition } from '@/hooks';
import { convertToEmoji } from '@/utils';

import 'react-datepicker/dist/react-datepicker.css';
import styles from './Form.module.css';

const BASE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

function Form() {
	const { createCity, isLoading } = useCityContext();
	const navigate = useNavigate();

	const [isLoadingGeocoding, setIsLoadingGeocoding] = useState(false);
	const [cityName, setCityName] = useState('');
	const [country, setCountry] = useState('');
	const [date, setDate] = useState<Date | null>(new Date());
	const [notes, setNotes] = useState('');
	const [emoji, setEmoji] = useState('');
	const [geocodingError, setGeocodingError] = useState('');

	const { lat, lng } = useUrlPosition();

	const handleSubmit = async (e: SubmitEvent) => {
		e.preventDefault();

		if (!cityName || !date) return;

		const newCity = {
			cityName,
			country,
			emoji,
			date,
			notes,
			position: { lat: Number(lat), lng: Number(lng) },
		};

		await createCity(newCity);
		navigate(ROUTES.CITIES);
	};

	useEffect(() => {
		if (!lat && !lng) return;

		const fetchCityData = async () => {
			try {
				setIsLoadingGeocoding(true);
				setGeocodingError('');

				const response = await fetch(`${BASE_URL}?latitude=${lat}&longitude=${lng}`);
				const data = await response.json();

				if (!data.countryCode) {
					throw new Error("That doesn't seem to be a city. Click somewhere else.");
				}

				setCityName(data.city || data.locality || '');
				setCountry(data.countryName || '');
				setEmoji(convertToEmoji(data.countryCode ?? ''));
			} catch (err) {
				if (err instanceof Error) setGeocodingError(err.message);
			} finally {
				setIsLoadingGeocoding(false);
			}
		};

		fetchCityData();
	}, [lat, lng]);

	if (!lat && !lng)
		return <Message message='Start by clicking somewhere on the map' />;

	if (isLoadingGeocoding) return <Spinner />;

	if (geocodingError) return <Message message={geocodingError} />;

	return (
		<form
			className={`${styles.form} ${isLoading && styles.loading}`}
			onSubmit={handleSubmit}
		>
			<div className={styles.row}>
				<label htmlFor='cityName'>City name</label>
				<input
					id='cityName'
					onChange={e => setCityName(e.target.value)}
					value={cityName}
				/>
				<span className={styles.flag}>{emoji}</span>
			</div>

			<div className={styles.row}>
				<label htmlFor='date'>When did you go to {cityName}?</label>
				<DatePicker
					id='date'
					selected={date}
					onChange={(date: Date | null) => setDate(date)}
					dateFormat='dd/MM/yyyy'
				/>
			</div>

			<div className={styles.row}>
				<label htmlFor='notes'>Notes about your trip to {cityName}</label>
				<textarea
					id='notes'
					onChange={e => setNotes(e.target.value)}
					value={notes}
				/>
			</div>

			<div className={styles.buttons}>
				<Button type='submit'>Add</Button>
				<BackButton />
			</div>
		</form>
	);
}

export default Form;
