import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
	MapContainer,
	Marker,
	Popup,
	TileLayer,
	useMap,
	useMapEvents,
} from 'react-leaflet';

import { ROUTES } from '@/constants/routes';
import { useCityContext } from '@/contexts/city/useCityContext';
import { useGeolocation, useUrlPosition } from '@/hooks';
import { Button } from '../Button';

import styles from './Map.module.css';

type Coords = [number, number];

const Map = () => {
	const [mapPosition, setMapPosition] = useState<Coords>([40, 0]);
	const { cities } = useCityContext();
	const { lat, lng } = useUrlPosition();

	const {
		isLoading: isLoadingPosition,
		position: geolocationPosition,
		getPosition,
	} = useGeolocation();

	useEffect(() => {
		if (!lat || !lng) return;
		// eslint-disable-next-line
		setMapPosition([Number(lat), Number(lng)]);
	}, [lat, lng]);

	useEffect(() => {
		if (geolocationPosition) {
			const { lat, lng } = geolocationPosition;
			// eslint-disable-next-line
			setMapPosition([lat, lng]);
		}
	}, [geolocationPosition]);

	return (
		<div className={styles.mapWrapper}>
			{!geolocationPosition && (
				<Button variant='position' onClick={getPosition}>
					{isLoadingPosition ? 'Loading...' : 'Use your position'}
				</Button>
			)}
			<MapContainer
				className={styles.mapContainer}
				center={mapPosition}
				zoom={13}
				scrollWheelZoom={false}
			>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
					url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
				/>
				{cities.map(city => (
					<Marker key={city.id} position={[city.position.lat, city.position.lng]}>
						<Popup>
							{city.emoji} {city.cityName}
						</Popup>
					</Marker>
				))}
				<ChangeMapView center={mapPosition} />
				<DetectClick />
			</MapContainer>
		</div>
	);
};

function ChangeMapView({ center }: { center: [number, number] }) {
	const map = useMap();

	useEffect(() => {
		map.setView(center, 10);
	}, [center, map]);

	return null;
}

function DetectClick() {
	const navigate = useNavigate();

	useMapEvents({
		click: e => {
			navigate(`${ROUTES.FORM}?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
		},
	});

	return null;
}

export default Map;
