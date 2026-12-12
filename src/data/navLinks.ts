export const getNavLinks = (base: string) => [
	{ href: base, label: 'About' },
	{ href: `${base}home/`, label: 'Home' },
	{ href: `${base}blog/`, label: 'Blog' },
	{ href: `${base}tags/`, label: 'Tags' },
];
