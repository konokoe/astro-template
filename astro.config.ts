import { defineConfig } from 'astro/config'

/**
 * Official integrations:
 * @see https://astro.build/integrations
 */
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'
import partytown from '@astrojs/partytown'
import mdx from '@astrojs/mdx'

/**
 * Community integrations:
 * @see https://astro.build/integrations
 */
import compress from 'astro-compress'
import metaTags from 'astro-meta-tags'
import icon from 'astro-icon'

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	base: '/',
	outDir: './dist',
	server: {
		host: true,
		// port: 4321,
	},
	integrations: [
		tailwind({}),
		sitemap({
			filter: (page) => {
				return !page.includes('/templates/')
			},
		}),
		partytown({
			config: {
				forward: ['dataLayer.push'],
			},
		}),
		mdx(),
		metaTags(),
		compress({
			JavaScript: false,
			SVG: false,
			Image: false,
		}),
		icon(),
	],
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	// i18n: {
	// 	defaultLocale: "ja",
	// 	locales: ["ja", "en", "zh", "ko"],
	// },
	devToolbar: {
		enabled: false,
	},
})
