import { useNavigate } from 'react-router-dom';

import { Button } from '../Button';

const BackButton = () => {
	const navigate = useNavigate();

	return (
		<Button variant='back' onClick={() => navigate(-1)}>
			&larr; Back
		</Button>
	);
};

export default BackButton;
