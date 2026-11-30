#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const SETUP = require('./provider-setup');

const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data.json'), 'utf8'));

const SPONSORS_PAGE = 'https://opencollective.com/awesome-free-llm-apis';
// GitHub traffic stats only cover 14 days: refresh this figure once a month.
const MONTHLY_VIEWS = '250,000+';

const SPONSORS = [
	{name: 'Okapi', url: 'https://okapi.bot/go/awesome-free-llm-apis', tier: 'sponsor', tagline: 'Free API watcher. No more breaking changes.', logoLight: 'media/okapi-logo-light.svg', logoDark: 'media/okapi-logo-dark.svg'},
	{name: 'Weflayr', url: 'https://weflayr.com/?utm_source=github&utm_medium=awesome-free-llm-apis&utm_campaign=listing', tier: 'sponsor', tagline: 'The next-generation AI Gateway.', logoLight: 'media/weflayr-logo-light.svg', logoDark: 'media/weflayr-logo-dark.svg'},
	{name: 'CodingPass', url: 'https://codingpass.ai', tier: 'sponsor', tagline: 'One subscription for every coding agent.', logoLight: 'media/codingpass-logo-light.svg', logoDark: 'media/codingpass-logo-dark.svg'},
];

const LOGO_WIDTH = {gold: 280, sponsor: 180};

function sponsorLogo({name, url, logoLight, logoDark}, width) {
	return `\t<a href="${url}">
\t\t<picture>
\t\t\t<source media="(prefers-color-scheme: dark)" srcset="${logoDark}">
\t\t\t<img src="${logoLight}" width="${width}" alt="${name}">
\t\t</picture>
\t</a>`;
}

function sponsorBlock(sponsor, width) {
	const tagline = sponsor.tagline ? `\n\t<br>\n\t<sub>${sponsor.tagline}</sub>` : '';
	return `<p align="center">\n${sponsorLogo(sponsor, width)}${tagline}\n</p>`;
}

function sponsorsSection() {
	const gold = SPONSORS.filter(s => s.tier === 'gold');
	const sponsors = SPONSORS.filter(s => s.tier === 'sponsor');
	const goldBlocks = gold.map(s => sponsorBlock(s, LOGO_WIDTH.gold));
	if (gold.length === 0) {
		goldBlocks.push(sponsorBlock({
			name: 'Your logo here',
			url: SPONSORS_PAGE,
			logoLight: 'media/sponsor-slot-light.svg',
			logoDark: 'media/sponsor-slot-dark.svg',
		}, LOGO_WIDTH.gold));
	}

	const sections = [`<h3 align="center">Gold sponsors</h3>\n\n${goldBlocks.join('\n\n')}`];
	if (sponsors.length > 0) {
		const cells = sponsors.map(s => {
			const logo = sponsorLogo(s, s.width || LOGO_WIDTH.sponsor).replace(/^\t/gm, '\t\t\t');
			const tagline = s.tagline ? `\n\t\t\t<br>\n\t\t\t<sub>${s.tagline}</sub>` : '';
			return `\t\t<td align="center" width="300">\n${logo}${tagline}\n\t\t</td>`;
		}).join('\n');
		sections.push(`<h3 align="center">Sponsors</h3>\n\n<table align="center">\n\t<tr>\n${cells}\n\t</tr>\n</table>`);
	}

	sections.push(`<p align="center"><sub>${MONTHLY_VIEWS} views a month from developers · <a href="${SPONSORS_PAGE}">Become a sponsor</a></sub></p>`);

	return sections.join('\n\n');
}

const HEADER = `<h1 align="center">
\t<a href="https://github.com/mnfst/awesome-free-llm-apis">
\t\t<img src="media/awesome-free-llm-apis.png" width="500" alt="Awesome Free LLM APIs">
\t</a>
</h1>

<p align="center">
\t<a href="https://awesome.re">
\t\t<img src="https://awesome.re/badge-flat2.svg" alt="Awesome">
\t</a>
</p>

<p align="center">LLM APIs with permanent free tiers for text inference.</p>

<p align="center"><sub>Most providers offer an OpenAI-compatible endpoint. Native and compatible base URLs can differ. Each link points to the provider's API key page.</sub></p>

<p align="center"><sub>All of those free LLM APIs are available at <a href="https://manifest.build">manifest.build</a> - make reliable agents.</sub></p>

<hr>

${sponsorsSection()}

<hr>`;

function alignTable(header, rows) {
	const widths = header.map((cell, i) => {
		const longestRow = rows.reduce((max, row) => Math.max(max, row[i].length), 0);
		return Math.max(cell.length, longestRow, 3);
	});
	const pad = (cell, i) => cell + ' '.repeat(widths[i] - cell.length);
	const formatRow = cells => `| ${cells.map(pad).join(' | ')} |`;
	const separator = `| ${widths.map(w => '-'.repeat(w)).join(' | ')} |`;
	return [formatRow(header), separator, ...rows.map(formatRow)].join('\n');
}

function formatModelName(name) {
	return /[/:]/.test(name) ? `\`${name}\`` : name;
}

function buildTable(models) {
	const header = ['Model Name', 'Context', 'Max Output', 'Modality', 'Rate Limit'];
	const rows = models.map(m => [formatModelName(m.name), m.context, m.maxOutput, m.modality, m.rateLimit]);
	return alignTable(header, rows);
}

function buildProviderSection(provider) {
	const desc = provider.footnoteRef != null
		? `${provider.description} [^${provider.footnoteRef}]`
		: provider.description;
	const parts = [
		`### [${provider.name}](${provider.url}) ${provider.flag}`,
		'',
		desc,
	];
	if (provider.baseUrl != null) {
		const setup = SETUP[provider.name.toLowerCase()];
		const compatible = setup && setup.openaiBaseUrl;
		if (compatible && compatible.replace(/\/$/, '') !== provider.baseUrl.replace(/\/$/, '')) {
			parts.push('', `Native API base URL: \`${provider.baseUrl}\``, '', `OpenAI-compatible base URL: \`${compatible}\``);
		} else {
			parts.push('', `Base URL: \`${provider.baseUrl}\``);
		}
	}
	parts.push('', buildTable(provider.models));
	return parts.join('\n');
}

const providerAPIs = data.providers
	.filter(p => p.category === 'provider_api')
	.sort((a, b) => a.name.localeCompare(b.name));

const inferenceProviders = data.providers
	.filter(p => p.category === 'inference_provider')
	.sort((a, b) => a.name.localeCompare(b.name));

const glossaryTable = alignTable(
	['Abbreviation', 'Meaning'],
	data.glossary.map(g => [`**${g.abbreviation}**`, g.meaning]),
);

const footnoteLines = data.footnotes
	.sort((a, b) => a.id - b.id)
	.map(f => `[^${f.id}]: ${f.text}`)
	.join('\n');

const parts = [
	HEADER,
	'',
	'## Contents',
	'',
	'- [Provider APIs](#provider-apis)',
	'- [Inference providers](#inference-providers)',
	'- [Glossary](#glossary)',
	'',
	'## Provider APIs',
	'',
	'APIs run by the companies that train or fine-tune the models themselves.',
	'',
	providerAPIs.map(buildProviderSection).join('\n\n'),
	'',
	'## Inference providers',
	'',
	'Third-party platforms that host open-weight models from various sources.',
	'',
	inferenceProviders.map(buildProviderSection).join('\n\n'),
	'',
	'## Glossary',
	'',
	glossaryTable,
	'',
	'## Contributing',
	'',
	'Know a free tier that\'s missing? [Open a PR](contributing.md). Include the provider, endpoint, rate limits (link to their docs), and a few notable models. Trial credits and time-limited promos don\'t count.',
	'',
	footnoteLines,
	'',
];

const output = parts.join('\n');
fs.writeFileSync(path.join(ROOT, 'README.md'), output);
console.log('README.md generated successfully.');
