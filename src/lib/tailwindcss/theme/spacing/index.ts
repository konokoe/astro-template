import defaultTheme from 'tailwindcss/defaultTheme'

/** w-{*}/10 */
const ratioSpacing = () => {
	return new Array(10).fill(0).map((_, i) => ({ [`${i + 1}/10`]: `${(i + 1) * 10}%` }))
}

const defaultSpacing = {
	'4xl': 'var(--b-size-4xl)',
	'3xl': 'var(--b-size-3xl)',
	'2xl': 'var(--b-size-2xl)',
	xl: 'var(--b-size-xl)',
	lg: 'var(--b-size-lg)',
	base: 'var(--b-size-md)',
	sm: 'var(--b-size-sm)',
	xs: 'var(--b-size-xs)',
	'2xs': 'var(--b-size-2xs)',
	'3xs': 'var(--b-size-3xs)',
	'4xs': 'var(--b-size-4xs)',
	'5xs': 'var(--b-size-5xs)',
	'6xs': 'var(--b-size-6xs)',
	'l-4xl': 'var(--b-l-size-4xl)',
	'l-3xl': 'var(--b-l-size-3xl)',
	'l-2xl': 'var(--b-l-size-2xl)',
	'l-base': 'var(--b-l-size-base)',
	'xl-base': 'var(--b-xl-size-base)',
}

const uniqueSpacing = {
	'sp-side': 'var(--sp-side)',
	'pc-side': 'var(--pc-side)',
	'header-height': 'var(--header-height)',
}

const width = {
	menu: 'var(--menu-width)',
}

const maxWidth = {
	menu: 'var(--menu-width)',
}

const height = {
	header: 'var(--header-height)',
}

const uniqueGridTemplateColumns = {
	bloglayout: `1fr ${defaultTheme.spacing['75']}`,
	'auto-1fr': 'auto minmax(0, 1fr)',
}

const gridTemplateColumns = Object.assign({}, uniqueGridTemplateColumns)

const uniqueGridTemplateRows = {
	'screen-layout': 'repeat(auto-fill, minmax(0, 100vh))',
	'auto-1fr': 'auto minmax(0, 1fr)',
}

const gridTemplateRows = Object.assign({}, uniqueGridTemplateRows)

export const spacing = Object.assign({}, ...ratioSpacing(), uniqueSpacing, defaultSpacing)

export const zIndex = {
	8: 8,
	9: 9,
	10: 10,
	11: 11,
	12: 12,
	98: 98,
	99: 99,
	100: 100,
	101: 101,
	102: 102,
	103: 103,
	197: 197,
	198: 198,
	199: 199,
	200: 200,
	201: 201,
	202: 202,
	298: 298,
	299: 299,
	300: 300,
	301: 301,
	302: 302,
}

const transitionProperty = {
	'transform-opacity': 'transform, opacity',
	'visibility-opacity': 'visibility, opacity',
}

const transitionDelay = {
	2000: '2000ms',
}

const transitionTimingFunction = {
	load: 'cubic-bezier(0.83, 0, 0.17, 1), cubic-bezier(0.83, 0, 0.17, 1)',
}

export const spacingProps = {
	spacing,
	zIndex,
	width: Object.assign({}, width),
	maxWidth: Object.assign({}, maxWidth),
	height,
	gridTemplateColumns,
	gridTemplateRows,
	transitionProperty,
	transitionDelay,
	transitionTimingFunction,
}
