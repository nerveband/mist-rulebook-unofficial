// 2027 competitions by category, from the official 2027 MIST rulebook.
// early = has an early submission due two weeks before the tournament (rulebook p. 9).
export interface Comp { id: string; name: string; href: string; early?: string; closed?: string; }
export interface Category { id: string; name: string; sport?: boolean; comps: Comp[]; }

export const CATEGORIES: Category[] = [
	{ id: 'kq', name: "Knowledge & Qur'an", comps: [
		{ id: 'kt', name: 'Knowledge Tests', href: '/rulebook/knowledge-quran/knowledge-tests/' },
		{ id: 'qm', name: "Qur'an Memorization (Level 1, 2, or 3)", href: '/rulebook/knowledge-quran/quran-memorization/' },
		{ id: 'qr', name: "Qur'an Recitation", href: '/rulebook/knowledge-quran/quran-recitation/' },
	]},
	{ id: 'arts', name: 'Arts', comps: [
		{ id: '2d', name: '2D Art', href: '/rulebook/arts/2d-art/' },
		{ id: '3d', name: '3D Art', href: '/rulebook/arts/3d-art/' },
		{ id: 'fd', name: 'Fashion Design', href: '/rulebook/arts/fashion-design/' },
		{ id: 'da', name: 'Digital Art', href: '/rulebook/arts/digital-art/', early: 'Digital Art submission' },
		{ id: 'ph', name: 'Photography', href: '/rulebook/arts/photography/', early: 'Photography submission (new in 2027)' },
	]},
	{ id: 'wo', name: 'Writing & Oratory', comps: [
		{ id: 'ee', name: 'Extemporaneous Essay', href: '/rulebook/writing-oratory/extemporaneous-essay/' },
		{ id: 'es', name: 'Extemporaneous Speaking', href: '/rulebook/writing-oratory/extemporaneous-speaking/' },
		{ id: 'oo', name: 'Original Oratory', href: '/rulebook/writing-oratory/original-oratory/' },
		{ id: 'po', name: 'Poetry', href: '/rulebook/writing-oratory/poetry/', early: 'Poetry submission' },
		{ id: 'pe', name: 'Prepared Essay', href: '/rulebook/writing-oratory/prepared-essay/', early: 'Prepared Essay submission' },
		{ id: 'sf', name: 'Short Fiction', href: '/rulebook/writing-oratory/short-fiction/', early: 'Short Fiction submission' },
		{ id: 'sw', name: 'Spoken Word', href: '/rulebook/writing-oratory/spoken-word/' },
	]},
	{ id: 'br', name: 'Brackets', comps: [
		{ id: 'db', name: 'Debate (Public Forum)', href: '/rulebook/brackets/debate/' },
		{ id: 'mo', name: 'Math Olympics', href: '/rulebook/brackets/math-olympics/' },
		{ id: 'qb', name: 'MIST Quiz Bowl', href: '/rulebook/brackets/quiz-bowl/' },
		{ id: 'im', name: 'Improv', href: '/rulebook/brackets/improv/' },
	]},
	{ id: 'gp', name: 'Group Projects', comps: [
		{ id: 'bv', name: 'Business Venture', href: '/rulebook/group-projects/business-venture/', early: 'Business Venture proposal' },
		{ id: 'hs', name: 'Humanitarian Service', href: '/rulebook/group-projects/humanitarian-service/', closed: 'Registration closed until MIST confirms a charity partner' },
		{ id: 'nr', name: 'Nasheed/Rap', href: '/rulebook/group-projects/nasheed-rap/' },
		{ id: 'stem', name: 'STEM Symposium', href: '/rulebook/group-projects/stem-symposium/', early: 'STEM Symposium research strategy' },
		{ id: 'film', name: 'Short Film', href: '/rulebook/group-projects/short-film/', early: 'Short Film submission' },
		{ id: 'sm', name: 'Social Media', href: '/rulebook/group-projects/social-media/', early: 'Social Media submission' },
	]},
	{ id: 'sp', name: 'Sports', sport: true, comps: [
		{ id: 'bb', name: 'Basketball', href: '/rulebook/sports/basketball/' },
	]},
];

// 2027 Public Forum resolutions, from the official MIST rulebook page (getmistified.com/rulebook, updated Nov 25, 2026).
export const RESOLUTIONS = [
	'Resolved: The United States federal government should enact a moratorium on hyperscale data center construction.',
	"Resolved: European members of the North Atlantic Treaty Organization should ratify the Treaty on the Prohibition of Nuclear Weapons.",
	"Resolved: The People's Republic of China should substantially reduce its international extraction of natural resources.",
];

// Knowledge Test books with listed page counts (publisher or retailer listing for the edition on the books page).
export const BOOKS = [
	{ id: 'kt1', test: 'Knowledge Test 1', title: 'Kingdom of Characters', pages: 336 },
	{ id: 'kt2', test: 'Knowledge Test 2', title: 'Waiting to Be Arrested at Night', pages: 272 },
	{ id: 'kt3', test: 'Knowledge Test 3', title: 'Valley of Death', pages: 496 },
	{ id: 'kt4', test: 'Knowledge Test 4', title: 'Destiny Disrupted', pages: 416 },
];

// Shared tournament date (set in the planner or the reading plan).
export const DATE_KEY = 'mist-2027-tournament-date';
