import test from 'node:test'
import assert from 'node:assert/strict'
import { isRangeAvailable, nightsBetween } from '../src/availability.js'

const booking = (overrides = {}) => ({
  apartmentId: 'shoreline',
  checkIn: '2026-12-10',
  checkOut: '2026-12-13',
  status: 'confirmed',
  ...overrides,
})

test('rejects dates that overlap a confirmed booking, including one shared night', () => {
  assert.equal(isRangeAvailable('shoreline', '2026-12-12', '2026-12-14', [booking()], []), false)
})

test('allows back-to-back stays at a check-out boundary', () => {
  assert.equal(isRangeAvailable('shoreline', '2026-12-13', '2026-12-15', [booking()], []), true)
})

test('ignores bookings for other apartments and reservations not confirmed', () => {
  const reservations = [
    booking({ apartmentId: 'another-stay' }),
    booking({ status: 'pending' }),
    booking({ status: 'cancelled' }),
  ]
  assert.equal(isRangeAvailable('shoreline', '2026-12-11', '2026-12-12', reservations, []), true)
})

test('rejects manual blocks but permits a stay that ends when a block begins', () => {
  const blocks = [{ apartmentId: 'shoreline', start: '2026-12-13', end: '2026-12-16' }]
  assert.equal(isRangeAvailable('shoreline', '2026-12-12', '2026-12-14', [], blocks), false)
  assert.equal(isRangeAvailable('shoreline', '2026-12-11', '2026-12-13', [], blocks), true)
})

test('rejects missing or reversed dates and counts calendar nights', () => {
  assert.equal(isRangeAvailable('shoreline', '', '2026-12-13', [], []), false)
  assert.equal(isRangeAvailable('shoreline', '2026-12-13', '2026-12-12', [], []), false)
  assert.equal(nightsBetween('2026-12-10', '2026-12-13'), 3)
})
