import { useState } from 'react';

type Position = {
	lat: number;
	lng: number;
};

export const useGeolocation = (defaultPosition: Position | null = null) => {
	const [isLoading, setIsLoading] = useState(false);
	const [position, setPosition] = useState<Position | null>(defaultPosition);
	const [error, setError] = useState<string | null>(null);

	function getPosition() {
		if (!navigator.geolocation)
			return setError('Your browser does not support geolocation');

		setIsLoading(true);
		setError(null);
		navigator.geolocation.getCurrentPosition(
			pos => {
				setPosition({
					lat: pos.coords.latitude,
					lng: pos.coords.longitude,
				});
				setIsLoading(false);
			},
			error => {
				setError(error.message);
				setIsLoading(false);
			},
		);
	}

	return { isLoading, position, error, getPosition };
};
