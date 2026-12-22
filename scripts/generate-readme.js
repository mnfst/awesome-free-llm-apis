#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const SETUP = require('./provider-setup');

const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data.json'), 'utf8'));

const SPONSORS_PAGE = 'https://opencollective.com/awesome-free-llm-apis';
// GitHub traffic stats only cover 14 days: refresh this figure once a month.
const MONTHLY_VIEWS = '200,000';

// Sponsor and provider links go through go.manifest.build, which counts the
// click and then redirects to `url`. links.json lists every redirect.
const CLICK_COUNTER = 'https://go.manifest.build';

// sponsors.json lists the sponsors. Tiers: `diamond` (one model or inference
// provider at a time), `gold` (4 places) and `sponsor`. A diamond entry also
// takes `offer: {text, url}`: the Sponsored line shown above the list, which
// links to its offer on Manifest. `link` sets the name used in the
// go.manifest.build address when it differs from the sponsor name.
// Each entry says how its term ends, read by scripts/check-sponsors.js:
// `collective` (its account on Open Collective), `until` (the last paid day)
// or `manual: true` (never removed by the check).
const SPONSORS = JSON.parse(fs.readFileSync(path.join(ROOT, 'sponsors.json'), 'utf8'));
SPONSORS.forEach(s => {
	const terms = ['collective', 'until', 'manual'].filter(k => s[k]);
	if (terms.length !== 1) {
		throw new Error(`${s.name}: set exactly one of collective, until or manual in sponsors.json.`);
	}
});

// Logo boxes: 224x62 for diamond and gold, 180x50 for sponsors.
const LOGO_WIDTH = {diamond: 224, gold: 224, sponsor: 180};
const CELL_WIDTH = {diamond: 400, gold: 400, sponsor: 300};

const DIAMOND_PLACES = 1;
const GOLD_PLACES = 4;

// Open slots sit next to the sponsors of their tier while a place is free.
// Each one links to its tier on Open Collective.
const DIAMOND_SLOT = {
	name: 'Your logo here',
	url: `${SPONSORS_PAGE}/contribute/diamond-108339`,
	logoLight: 'media/diamond-slot-light.svg',
	logoDark: 'media/diamond-slot-dark.svg',
};

const GOLD_SLOT = {
	name: 'Your logo here',
	url: `${SPONSORS_PAGE}/contribute/gold-sponsor-107646`,
	logoLight: 'media/sponsor-slot-light.svg',
	logoDark: 'media/sponsor-slot-dark.svg',
};

const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const offerSlug = name => `${slug(name)}-offer`;

function sponsorLogo({name, link, url, logoLight, logoDark, tier}, width) {
	// The open slot has no tier: it links straight to the sponsors page.
	const href = tier ? `${CLICK_COUNTER}/${slug(link || name)}` : url;
	return `\t<a href="${href}">
\t\t<picture>
\t\t\t<source media="(prefers-color-scheme: dark)" srcset="${logoDark}">
\t\t\t<img src="${logoLight}" width="${width}" alt="${name}">
\t\t</picture>
\t</a>`;
}

function sponsorTable(sponsors, tier, columns = sponsors.length) {
	const cells = sponsors.map(s => {
		if (s === null) {
			return `\t\t<td width="${CELL_WIDTH[tier]}"></td>`;
		}

		const logo = sponsorLogo(s, s.width || LOGO_WIDTH[tier]).replace(/^\t/gm, '\t\t\t');
		const tagline = s.tagline ? `\n\t\t\t<br>\n\t\t\t<sub>${s.tagline}</sub>` : '';
		return `\t\t<td align="center" width="${CELL_WIDTH[tier]}">\n${logo}${tagline}\n\t\t</td>`;
	});
	const rows = [];
	for (let i = 0; i < cells.length; i += columns) {
		rows.push(`\t<tr>\n${cells.slice(i, i + columns).join('\n')}\n\t</tr>`);
	}
	// GitHub shades every second table row. An empty row between two rows keeps
	// all the visible rows unshaded.
	return `<table align="center">\n${rows.join('\n\t<tr></tr>\n')}\n</table>`;
}

const GOLD_COLUMNS = 2;
const SPONSOR_COLUMNS = 4;

const diamond = SPONSORS.filter(s => s.tier === 'diamond');
const gold = SPONSORS.filter(s => s.tier === 'gold');
if (diamond.length > DIAMOND_PLACES) {
	throw new Error(`Only ${DIAMOND_PLACES} diamond sponsor at a time.`);
}
if (gold.length > GOLD_PLACES) {
	throw new Error(`Only ${GOLD_PLACES} gold sponsors at a time.`);
}
diamond.forEach(s => {
	if (!s.offer || !s.offer.text || !s.offer.url) {
		throw new Error(`${s.name} is a diamond sponsor: give it an offer with a text and a url.`);
	}
});

function sponsorsSection() {
	const sponsors = SPONSORS.filter(s => s.tier === 'sponsor');

	// Gold sponsors sit two per row. One open slot follows them while a place
	// is free, and empty cells (null) fill the rest of the last row.
	const goldCells = gold.length < GOLD_PLACES ? [...gold, GOLD_SLOT] : [...gold];
	while (goldCells.length % GOLD_COLUMNS !== 0) {
		goldCells.push(null);
	}

	const sections = [
		'<p align="center">This list stays free and up to date thanks to these wonderful sponsors.</p>',
	];
	// The diamond row holds the diamond sponsor, or its open slot.
	const diamondCells = diamond.length > 0 ? diamond : [DIAMOND_SLOT];
	sections.push(`<h3 align="center">Diamond sponsor</h3>\n\n${sponsorTable(diamondCells, 'diamond')}`);
	sections.push(`<h3 align="center">Gold sponsors</h3>\n\n${sponsorTable(goldCells, 'gold', GOLD_COLUMNS)}`);
	if (sponsors.length > 0) {
		// Sponsors sit four per row. Past four, empty cells (null) fill the last
		// row, so its logos start on the left under the first row.
		const sponsorCells = [...sponsors];
		while (sponsorCells.length > SPONSOR_COLUMNS && sponsorCells.length % SPONSOR_COLUMNS !== 0) {
			sponsorCells.push(null);
		}
		sections.push(`<h3 align="center">Sponsors</h3>\n\n${sponsorTable(sponsorCells, 'sponsor', SPONSOR_COLUMNS)}`);
	}

	sections.push(`<p align="center"><sub>${MONTHLY_VIEWS} views a month from developers · <a href="${SPONSORS_PAGE}">Become a sponsor</a></sub></p>`);

	return sections.join('\n\n');
}

// The diamond sponsor's offer, shown above the list.
function sponsoredLine() {
	return diamond
		.map(s => `\n\n<p align="center"><b>Sponsored</b> · <a href="${CLICK_COUNTER}/${offerSlug(s.name)}">${s.offer.text}</a></p>`)
		.join('');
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

<hr>${sponsoredLine()}`;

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

// data.json text is written straight into the README: a "<tag" would arrive as HTML, so a
// pull request could inject markup. Escape the "<" that starts a tag and leave comparisons
// such as "<=500 RPD" readable.
function escapeText(text) {
	return String(text ?? '').replace(/<(?=[A-Za-z/!?])/g, '&lt;');
}

function formatModelName(name) {
	return /[/:]/.test(name) ? `\`${escapeText(name)}\`` : escapeText(name);
}

function buildTable(models) {
	const header = ['Model Name', 'Context', 'Max Output', 'Modality', 'Rate Limit'];
	const rows = models.map(m => [formatModelName(m.name), m.context, m.maxOutput, m.modality, m.rateLimit]);
	return alignTable(header, rows);
}

function buildProviderSection(provider) {
	const desc = provider.footnoteRef != null
		? `${escapeText(provider.description)} [^${provider.footnoteRef}]`
		: escapeText(provider.description);
	const parts = [
		`### [${escapeText(provider.name)}](${CLICK_COUNTER}/${slug(provider.name)}) ${provider.flag}`,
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
	data.glossary.map(g => [`**${escapeText(g.abbreviation)}**`, escapeText(g.meaning)]),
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
	'- [Agent skill](#agent-skill)',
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
	'## Agent skill',
	'',
	'[![skills.sh](https://skills.sh/b/mnfst/awesome-free-llm-apis)](https://skills.sh/mnfst/awesome-free-llm-apis)',
	'',
	'This list ships as an agent skill. Your agent picks a free provider with you and sets up the key.',
	'',
	'```bash',
	'npx skills add mnfst/awesome-free-llm-apis',
	'```',
	'',
	'## Contributing',
	'',
	'Know a free tier that\'s missing? Read the [contributing guide](contributing.md) and open a pull request.',
	'',
	footnoteLines,
	'',
];

const output = parts.join('\n');
fs.writeFileSync(path.join(ROOT, 'README.md'), output);

const links = {};
const addLink = (name, kind, url) => {
	if (links[slug(name)]) {
		throw new Error(`Two links share the name "${slug(name)}": rename one of them.`);
	}
	links[slug(name)] = {kind, url};
};
SPONSORS.forEach(s => addLink(s.link || s.name, 'sponsor', s.url));
diamond.forEach(s => addLink(offerSlug(s.name), 'sponsor', s.offer.url));
data.providers.forEach(p => addLink(p.name, 'provider', p.url));
fs.writeFileSync(path.join(ROOT, 'links.json'), JSON.stringify(links, null, '\t') + '\n');
console.log('README.md generated successfully.');
