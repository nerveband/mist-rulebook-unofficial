// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import beautifulMermaid from 'starlight-beautiful-mermaid';
import starlightScrollToTop from 'starlight-scroll-to-top';
import starlightVideos from 'starlight-videos';

export default defineConfig({
	site: 'https://mistrulebook.com',
	// Astro 7 defaults to the satteri Markdown processor. starlight-beautiful-mermaid is a rehype plugin, so keep unified.
	markdown: { processor: unified() },
	redirects: {
		'/changes/2026/': '/archive/2026/changes/2026/',
		'/rulebook/group-projects/science-fair/': '/rulebook/group-projects/stem-symposium/',
		'/regions/nashville/': '/archive/2026/regions/nashville/',
		'/regions/nashville/volleyball/': '/archive/2026/regions/nashville/volleyball/',
		'/regions/nashville/soccer/': '/archive/2026/regions/nashville/soccer/',
		'/quiz-bowl-topics/topic-1-water/': '/archive/2026/quiz-bowl-topics/topic-1-water/',
		'/quiz-bowl-topics/topic-2-sudan/': '/archive/2026/quiz-bowl-topics/topic-2-sudan/',
		'/quiz-bowl-topics/topic-3-housing/': '/archive/2026/quiz-bowl-topics/topic-3-housing/',
		'/quiz-bowl-topics/topic-4-seerah/': '/archive/2026/quiz-bowl-topics/topic-4-seerah/',
	},
	integrations: [
		beautifulMermaid(),
		starlight({
			title: 'MIST Rulebook',
			description: 'Unofficial MIST 2027 Competition Rulebook: The Oath of Time',
			plugins: [
				starlightScrollToTop(),
				starlightVideos(),
			],
			components: {
				Head: './src/components/Head.astro',
			},
			social: [
				{ icon: 'external', label: 'Official MIST Site', href: 'https://getmistified.com' },
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/nerveband/mist-rulebook-unofficial' },
			],
			customCss: ['@fontsource-variable/source-serif-4', './src/styles/custom.css'],
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'og:image',
						content: 'https://mistrulebook.com/og-image.png',
					},
				},
			],
			sidebar: [
				{ label: 'Home', link: '/' },
				{
					label: "What's New in 2027",
					link: '/changes/2027/',
				},
				{ label: 'Eligibility, Dress Code & Nationals', link: '/participate/' },
				{
					label: 'Practice Tools',
					collapsed: true,
					items: [
						{ label: 'All Tools', link: '/tools/' },
						{ label: 'Word-Count Checker', link: '/tools/word-count/' },
						{ label: 'Reading Plan', link: '/tools/reading-plan/' },
						{ label: 'Practice Timer', link: '/tools/timer/' },
						{ label: 'Public Forum Practice', link: '/tools/debate/' },
						{ label: 'Quiz Bowl Scorer', link: '/tools/quiz-bowl/' },
					],
				},
				{
					label: 'Quick Start Guides',
					items: [
						{ label: 'For Students', link: '/guides/for-students/' },
						{ label: 'For Coaches', link: '/guides/for-coaches/' },
						{ label: 'For Judges', link: '/guides/for-judges/' },
					],
				},
				{
					label: 'Resources',
					items: [
						{ label: 'Knowledge Test Books', link: '/knowledge-test-books/' },
						{
							label: 'Quiz Bowl Topics',
							items: [{ autogenerate: { directory: 'quiz-bowl-topics' } }],
						},
						{ label: 'Debate Topics', link: '/debate-topics/' },
						{ label: 'Glossary', link: '/glossary/' },
						{ label: 'PDFs & Official Links', link: '/resources/' },
						{ label: 'About This Site', link: '/about/' },
					],
				},
				{
					label: 'Rulebook',
					items: [
						{ label: 'Theme & Honor Code', link: '/rulebook/theme-honor-code/' },
						{ label: 'Tournament Guidelines', link: '/rulebook/tournament-guidelines/' },
						{ label: 'Competitor Guidelines', link: '/rulebook/competitor-guidelines/' },
						{ label: 'Audience Guidelines', link: '/rulebook/audience-guidelines/' },
						{ label: 'Early Submissions', link: '/rulebook/early-submissions/' },
						{
							label: 'Knowledge & Quran',
							items: [{ autogenerate: { directory: 'rulebook/knowledge-quran' } }],
						},
						{
							label: 'Arts',
							items: [{ autogenerate: { directory: 'rulebook/arts' } }],
						},
						{
							label: 'Writing & Oratory',
							items: [{ autogenerate: { directory: 'rulebook/writing-oratory' } }],
						},
						{
							label: 'Brackets',
							items: [{ autogenerate: { directory: 'rulebook/brackets' } }],
						},
						{
							label: 'Group Projects',
							items: [{ autogenerate: { directory: 'rulebook/group-projects' } }],
						},
						{
							label: 'Sports',
							items: [{ autogenerate: { directory: 'rulebook/sports' } }],
						},
					],
				},
				{
					label: '2026 Archive',
					collapsed: true,
					items: [
						{ label: 'Archive guide', link: '/archive/2026/' },
						{ label: 'Rulebook 2026', link: '/archive/2026/rulebook/theme-honor-code/' },
						{ label: 'Debate Topics 2026', link: '/archive/2026/debate-topics/' },
						{ label: 'Quiz Bowl Topics 2026', link: '/archive/2026/quiz-bowl-topics/topic-1-water/' },
						{ label: 'Knowledge Test Books 2026', link: '/archive/2026/knowledge-test-books/' },
						{ label: "What's New in 2026", link: '/archive/2026/changes/2026/' },
						{ label: 'Nashville Pilots 2026', link: '/archive/2026/regions/nashville/' },
					],
				},
			],
		}),
	],
});
