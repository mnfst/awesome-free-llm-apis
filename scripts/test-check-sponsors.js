'use strict';

const test = require('node:test');
const assert = require('node:assert');
const {decide, paidThrough} = require('./check-sponsors');

const oc = {name: 'Acme', collective: 'acme'};
const order = (status, extra = {}) => ({from: 'acme', status, createdAt: '2026-12-07T08:00:00Z', ...extra});
const pay = date => ({from: 'acme', date});
const run = (sponsors, orders, payments, today) => decide(sponsors, {orders, payments}, today);

test('one payment gives 30 days', () => {
	assert.strictEqual(paidThrough(['2026-12-07T08:53:20Z']), '2027-01-06');
	assert.strictEqual(paidThrough(['2027-01-14']), '2027-02-13');
});

test('a payment made before the end of the paid days extends them by 30', () => {
	assert.strictEqual(paidThrough(['2026-12-07', '2027-01-01']), '2027-02-05');
});

test('a payment made after a gap starts 30 new days', () => {
	assert.strictEqual(paidThrough(['2026-11-30', '2027-01-01']), '2027-01-31');
});

test('an active contribution stays, even after the paid days', () => {
	const r = run([oc], [order('ACTIVE')], [pay('2026-11-30')], '2026-12-31');
	assert.deepStrictEqual(r, {remove: [], warn: []});
});

test('a cancelled contribution stays until the end of the paid days', () => {
	const orders = [order('CANCELLED')];
	const payments = [pay('2026-12-07')];
	assert.deepStrictEqual(run([oc], orders, payments, '2027-01-06').remove, []);
	assert.strictEqual(run([oc], orders, payments, '2027-01-07').remove[0].name, 'Acme');
});

test('a failed payment keeps the logo 3 days, with a warning', () => {
	const orders = [order('ERROR', {nextChargeDate: '2027-01-01T00:00:00Z'})];
	const payments = [pay('2026-11-30')];
	const during = run([oc], orders, payments, '2027-01-04');
	assert.deepStrictEqual(during.remove, []);
	assert.strictEqual(during.warn.length, 1);
	const after = run([oc], orders, payments, '2027-01-05');
	assert.strictEqual(after.remove[0].name, 'Acme');
});

test('a failed payment never removes a sponsor before the end of the paid days', () => {
	const orders = [order('ERROR', {nextChargeDate: '2027-01-01T00:00:00Z'})];
	const payments = [pay('2026-12-07')];
	assert.deepStrictEqual(run([oc], orders, payments, '2027-01-06').remove, []);
	assert.strictEqual(run([oc], orders, payments, '2027-01-07').remove.length, 1);
});

test('a sponsor unknown to Open Collective is kept, with a warning', () => {
	const r = run([oc], [], [], '2027-01-01');
	assert.deepStrictEqual(r.remove, []);
	assert.strictEqual(r.warn.length, 1);
});

test('a new active contribution wins over an older cancelled one', () => {
	const orders = [order('CANCELLED', {createdAt: '2026-06-01T00:00:00Z'}), order('ACTIVE')];
	assert.deepStrictEqual(run([oc], orders, [pay('2026-06-01')], '2027-01-01').remove, []);
});

test('an until date removes the sponsor the day after, and warns before', () => {
	const s = [{name: 'Byteful', until: '2027-06-04'}];
	assert.deepStrictEqual(run(s, [], [], '2027-06-04'), {remove: [], warn: []});
	assert.strictEqual(run(s, [], [], '2027-06-05').remove[0].name, 'Byteful');
	assert.strictEqual(run(s, [], [], '2027-05-21').warn.length, 1);
	assert.strictEqual(run(s, [], [], '2027-05-22').warn.length, 0);
});

test('a manual sponsor is never touched', () => {
	assert.deepStrictEqual(run([{name: 'Okapi', manual: true}], [], [], '2099-01-01'), {remove: [], warn: []});
});
