/* istanbul ignore file */
import { useState, useEffect } from 'react';

export const useDeviceDetect = () => {
	const [width, setWidth] = useState(window.innerWidth);

	const handleWindowSizeChange = () => {
		setWidth(window.innerWidth);
	};
	useEffect(() => {
		window.addEventListener('resize', handleWindowSizeChange);
		return () => {
			window.removeEventListener('resize', handleWindowSizeChange);
		};
		// oxlint-disable-next-line react/exhaustive-effect-dependencies
	}, []);

	return { isMobile: width <= 768 };
};

// oxlint-disable-next-line import/no-anonymous-default-export
export default null;
