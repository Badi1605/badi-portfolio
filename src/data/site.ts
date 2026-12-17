export const site = {
	brand: 'Badi',
	name: 'Jacob Yaakoub',
	title: 'Independent Software Developer',
	// Set SITE_URL at build time when the production domain is known.
	url: import.meta.env.SITE ?? '',
	email: 'yaakoubhadji5@gmail.com',
	github: 'https://github.com/Badi1605',
	linkedin: '',
	availableForWork: true,
};

export const navigation = [
	{ label: 'Home', href: '#home' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Services', href: '#services' },
	{ label: 'About', href: '#about' },
	{ label: 'Contact', href: '#contact' },
] as const;
