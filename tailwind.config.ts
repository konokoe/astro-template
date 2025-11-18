import { extend } from './src/lib/tailwindcss/theme/index.ts'
import { fontFamily } from './src/lib/tailwindcss/theme/fontFamily/index.ts'

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue,scss}'],
	theme: {
		extend,
		fontFamily,
	},
	plugins: [({ addComponents, theme }) => {}],
}
