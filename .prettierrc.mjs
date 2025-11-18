// .prettierrc.mjs
/** @type {import("prettier").Config} */
export default {
	plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
	trailingComma: 'es5',
	semi: false,
	singleQuote: true,
	arrowParens: 'always',
	printWidth: 120,
	useTabs: false,
	tabWidth: 2,
	overrides: [
		{
			files: '*.astro',
			options: {
				parser: 'astro',
			},
		},
	],
}
