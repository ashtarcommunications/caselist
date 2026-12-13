/* istanbul ignore file */
import { createBrowserHistory } from 'history';
import { fetch } from '@speechanddebate/nsda-js-utils';

export const history = createBrowserHistory();

export const fetchBase = async (path, options = {}, body = {}) => {
	const base = import.meta.env.VITE_API_BASE;
	const fetchOptions = {
		method: options.method ? options.method : 'GET',
		body: body instanceof FormData ? body : JSON.stringify(body),
		maxRetries: options.method && options.method !== 'GET' ? 1 : 3,
		retryDelay: import.meta.env.NODE_ENV === 'test' ? 10 : 100,
		credentials: 'include',
		headers:
			body instanceof FormData
				? {}
				: {
						'Content-Type': 'application/json',
					},
		...options,
	};

	if (fetchOptions.method === 'GET') {
		delete fetchOptions.body;
		delete fetchOptions.headers?.['Content-Type'];
	}

	try {
		const response = await fetch(`${base}/${path}`, fetchOptions);
		return options.raw ? response : response.json();
	} catch (err) {
		if (err.statusCode === 401) {
			history.push('/');
		}
		throw err;
	}
};

export const login = (username, password, remember) => {
	return fetchBase(`login`, { method: 'POST' }, { username, password, remember });
};

export const loadCaselists = (archived) => {
	return fetchBase(`caselists?archived=${archived ? 'true' : 'false'}`);
};

export const loadCaselist = (caselist) => {
	return fetchBase(`caselists/${caselist}`);
};

export const loadRecent = (caselist) => {
	return fetchBase(`caselists/${caselist}/recent`);
};

export const loadDownloads = (caselist) => {
	return fetchBase(`caselists/${caselist}/downloads`);
};

export const loadSchools = (caselist) => {
	return fetchBase(`caselists/${caselist}/schools`);
};

export const addSchool = (caselist, school) => {
	return fetchBase(`caselists/${caselist}/schools`, { method: 'POST' }, school);
};

export const loadSchool = (caselist, school) => {
	return fetchBase(`caselists/${caselist}/schools/${school}`);
};

export const loadSchoolHistory = (caselist, school) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/history`);
};

export const loadTeams = (caselist, school) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams`);
};

export const addTeam = (caselist, school, team) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams`, { method: 'POST' }, team);
};

export const updateTeam = (caselist, school, team, updates) => {
	return fetchBase(
		`caselists/${caselist}/schools/${school}/teams/${team}`,
		{ method: 'PATCH' },
		updates,
	);
};

export const loadTeam = (caselist, school, team) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams/${team}`);
};

export const deleteTeam = (caselist, school, team) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams/${team}`, {
		method: 'DELETE',
	});
};

export const loadTeamHistory = (caselist, school, team) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams/${team}/history`);
};

export const loadRounds = (caselist, school, team, side) => {
	return fetchBase(
		`caselists/${caselist}/schools/${school}/teams/${team}/rounds?side=${side || ''}`,
	);
};

export const addRound = (caselist, school, team, round) => {
	return fetchBase(
		`caselists/${caselist}/schools/${school}/teams/${team}/rounds`,
		{ method: 'POST' },
		round,
	);
};

export const loadRound = (caselist, school, team, round) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams/${team}/rounds/${round}`);
};

export const updateRound = (caselist, school, team, round, body) => {
	return fetchBase(
		`caselists/${caselist}/schools/${school}/teams/${team}/rounds/${round}`,
		{ method: 'PUT' },
		body,
	);
};

export const deleteRound = (caselist, school, team, round) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams/${team}/rounds/${round}`, {
		method: 'DELETE',
	});
};

export const addCite = (caselist, school, team, cite) => {
	return fetchBase(
		`caselists/${caselist}/schools/${school}/teams/${team}/cites`,
		{ method: 'POST' },
		cite,
	);
};

export const loadCites = (caselist, school, team, side) => {
	return fetchBase(
		`caselists/${caselist}/schools/${school}/teams/${team}/cites?side=${side || ''}`,
	);
};

export const deleteCite = (caselist, school, team, cite) => {
	return fetchBase(`caselists/${caselist}/schools/${school}/teams/${team}/cites/${cite}`, {
		method: 'DELETE',
	});
};

export const loadTabroomChapters = () => {
	return fetchBase(`tabroom/chapters`);
};

export const loadTabroomRounds = (slug) => {
	return fetchBase(`tabroom/rounds?slug=${slug}`);
};

export const loadTabroomStudents = () => {
	return fetchBase(`tabroom/students`);
};

export const addTabroomLink = (slug) => {
	return fetchBase(`tabroom/link`, { method: 'POST' }, { slug });
};

export const loadOpenEvFiles = (year) => {
	return fetchBase(`openev?year=${year}`);
};

export const addOpenEvFile = (file) => {
	return fetchBase(`openev`, { method: 'POST' }, file);
};

export const deleteOpenEvFile = (id) => {
	return fetchBase(`openev/${id}`, { method: 'DELETE' });
};

export const downloadFile = (path) => {
	return fetchBase(`download?path=${encodeURIComponent(path)}`, {
		raw: true,
		maxRetries: 1,
		headers: {},
	});
};

export const loadSearch = (q, shard) => {
	return fetchBase(`search?q=${encodeURI(q)}&shard=${encodeURI(shard)}`, {
		maxRetries: 1,
	});
};
