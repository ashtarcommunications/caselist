/* istanbul ignore file */
import { useEffect } from 'react';

const useScript = (url, data = {}) => {
	useEffect(() => {
		if (!import.meta.env.PROD || !url) {
			return;
		}

		const script = document.createElement('script');

		script.src = url;
		script.async = true;
		script.defer = true;

		Object.keys(data).forEach((d) => {
			script.dataset[d] = data[d];
		});

		document.querySelector('head').appendChild(script);

		return () => {
			// oxlint-disable-next-line unicorn/prefer-dom-node-remove
			document.querySelector('head').removeChild(script);
		};
	}, [url, data]);
};

export default useScript;
