#!/usr/bin/env node
'use strict';

// Daily check of the sponsors in sponsors.json. It says which sponsors have
// reached the end of their paid term, and which ones need a look.
//
//   node scripts/check-sponsors.js            print the decisions as JSON
//   node scripts/check-sponsors.js --apply    also remove the ended sponsors
//                                             from sponsors.json
//
// Rules:
//   - `manual: true`: never touched.
//   - `until`: removed the day after that date. A warning is sent 14, 7 and 1
//     days before.
//   - `collective` (an account on Open Collective): one payment gives 30 days
//     of display. While the contribution is active the sponsor stays. Once it
//     is cancelled the sponsor stays until the end of the paid days. After a
//     failed payment the sponsor also keeps GRACE_DAYS, because Open
//     Collective retries the charge.
//   - A sponsor that Open Collective does not know is never removed: the
//     check warns instead.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SPONSORS_FILE = path.join(ROOT, 'sponsors.json');
const COLLECTIVE = 'awesome-free-llm-apis';
const API = 'https://api.opencollective.com/graphql/v2';

const DAYS_PER_PAYMENT = 30;
const GRACE_DAYS = 3;
const WARN_BEFORE_UNTIL = [14, 7, 1];

// The contribution is alive or its payment is on the way: the sponsor stays.
const ALIVE = new Set(['ACTIVE', 'PROCESSING', 'NEW', 'PENDING', 'REQUIRE_CLIENT_CONFIRMATION', 'IN_REVIEW']);

const DAY = 24 * 60 * 60 * 1000;
const day = value => String(value).slice(0, 10);
const addDays = (date, n) => new Date(Date.parse(`${day(date)}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
const daysBetween = (from, to) => Math.round((Date.parse(`${day(to)}T00:00:00Z`) - Date.parse(`${day(from)}T00:00:00Z`)) / DAY);

// Last paid day. Each payment adds 30 days, starting at the payment day or at
// the end of the days already paid, whichever is later.
function paidThrough(paymentDates) {
	let end = null;
	[...paymentDates].map(day).sort().forEach(date => {
		const start = end && end > date ? end : date;
		end = addDays(start, DAYS_PER_PAYMENT);
	});
	return end;
}

// The order that counts for a sponsor: an alive one first, then the latest.
function currentOrder(orders) {
	const sorted = [...orders].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
	return sorted.find(o => ALIVE.has(o.status)) || sorted[0] || null;
}

function decide(sponsors, {orders, payments}, today) {
	const remove = [];
	const warn = [];

	sponsors.forEach(s => {
		if (s.manual) {
			return;
		}

		if (s.until) {
			const left = daysBetween(today, s.until);
			if (left < 0) {
				remove.push({name: s.name, reason: `The paid term ended on ${s.until}.`});
			} else if (WARN_BEFORE_UNTIL.includes(left)) {
				warn.push({name: s.name, message: `The paid term ends on ${s.until}, in ${left} day${left === 1 ? '' : 's'}.`});
			}
			return;
		}

		const slug = s.collective;
		const order = currentOrder(orders.filter(o => o.from === slug));
		const paid = paidThrough(payments.filter(p => p.from === slug).map(p => p.date));
		if (!order && !paid) {
			warn.push({name: s.name, message: `Open Collective shows no contribution from "${slug}". Check the account name in sponsors.json.`});
			return;
		}

		if (order && ALIVE.has(order.status)) {
			return;
		}

		let lastDay = paid || day(today);
		let reason = `The contribution on Open Collective is ${order ? order.status.toLowerCase() : 'gone'} and the paid days ended on ${lastDay}.`;
		if (order && order.status === 'ERROR') {
			// The failed charge was due on nextChargeDate. Without that date the
			// day of the last change of the order is the closest known day.
			const due = order.nextChargeDate && day(order.nextChargeDate) <= day(today) ? order.nextChargeDate : order.updatedAt;
			if (!due) {
				warn.push({name: s.name, message: 'The payment failed on Open Collective and the date of the failure is unknown. Check the contribution.'});
				return;
			}
			const grace = addDays(due, GRACE_DAYS);
			if (grace > lastDay) {
				lastDay = grace;
			}
			reason = `The payment due on ${day(due)} failed on Open Collective and nothing was paid since. The paid days ended on ${paid || 'that day'}.`;
			if (day(today) <= lastDay) {
				warn.push({name: s.name, message: `The payment failed on Open Collective. The logo stays until ${lastDay}, then a pull request removes it.`});
				return;
			}
		}

		if (day(today) > lastDay) {
			remove.push({name: s.name, reason});
		}
	});

	return {remove, warn};
}

async function fetchCollective() {
	const query = `{
		account(slug: "${COLLECTIVE}") {
			orders(filter: INCOMING, limit: 1000) {
				totalCount
				nodes { status createdAt updatedAt nextChargeDate fromAccount { slug } }
			}
			transactions(type: CREDIT, kind: CONTRIBUTION, limit: 1000) {
				totalCount
				nodes { createdAt isRefunded isRefund fromAccount { slug } }
			}
		}
	}`;
	const response = await fetch(API, {
		method: 'POST',
		headers: {'Content-Type': 'application/json'},
		body: JSON.stringify({query}),
	});
	if (!response.ok) {
		throw new Error(`Open Collective answered ${response.status}.`);
	}
	const body = await response.json();
	const account = body.data && body.data.account;
	if (body.errors || !account) {
		throw new Error(`Open Collective returned no data: ${JSON.stringify(body.errors || body)}`);
	}
	if (account.orders.totalCount > account.orders.nodes.length || account.transactions.totalCount > account.transactions.nodes.length) {
		throw new Error('Open Collective has more rows than one page: add paging to check-sponsors.js.');
	}
	return {
		orders: account.orders.nodes.map(o => ({
			from: o.fromAccount && o.fromAccount.slug,
			status: o.status,
			createdAt: o.createdAt,
			updatedAt: o.updatedAt,
			nextChargeDate: o.nextChargeDate,
		})),
		payments: account.transactions.nodes
			.filter(t => !t.isRefunded && !t.isRefund)
			.map(t => ({from: t.fromAccount && t.fromAccount.slug, date: t.createdAt})),
	};
}

async function main() {
	const apply = process.argv.includes('--apply');
	const sponsors = JSON.parse(fs.readFileSync(SPONSORS_FILE, 'utf8'));
	const needsCollective = sponsors.some(s => s.collective);
	const collective = needsCollective ? await fetchCollective() : {orders: [], payments: []};
	const result = decide(sponsors, collective, new Date().toISOString());

	if (apply && result.remove.length > 0) {
		const gone = new Set(result.remove.map(r => r.name));
		fs.writeFileSync(SPONSORS_FILE, JSON.stringify(sponsors.filter(s => !gone.has(s.name)), null, '\t') + '\n');
	}

	console.log(JSON.stringify(result, null, '\t'));
}

if (require.main === module) {
	main().catch(error => {
		console.error(error.message);
		process.exit(1);
	});
}

module.exports = {decide, paidThrough};
