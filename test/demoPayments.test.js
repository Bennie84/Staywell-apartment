import test from 'node:test'
import assert from 'node:assert/strict'
import { completeDemoPayment } from '../src/demoPayments.js'

const pendingPayment = (overrides = {}) => ({
  id: 'BK-3001',
  apartmentId: 'shoreline',
  checkIn: '2026-12-10',
  checkOut: '2026-12-12',
  status: 'pending_payment',
  paymentStatus: 'unpaid',
  total: 370000,
  ...overrides,
})

test('demo payment confirms an available booking without storing payment credentials', () => {
  const result = completeDemoPayment([pendingPayment()], [], 'BK-3001', 'demo_card')

  assert.equal(result.booking.status, 'confirmed')
  assert.equal(result.booking.paymentStatus, 'paid')
  assert.equal(result.booking.paymentMethod, 'demo_card')
  assert.match(result.booking.paymentReference, /^DEMO-/)
  assert.equal('cardNumber' in result.booking, false)
})

test('refuses payment when dates became unavailable before checkout', () => {
  const booking = pendingPayment()
  const competingBooking = {
    apartmentId: 'shoreline',
    checkIn: '2026-12-11',
    checkOut: '2026-12-13',
    status: 'confirmed',
  }
  const result = completeDemoPayment([booking, competingBooking], [], booking.id, 'demo_card')

  assert.match(result.error, /no longer available/)
  assert.equal(booking.paymentStatus, 'unpaid')
})

test('only accepts known demo payment methods and is idempotent after success', () => {
  const booking = pendingPayment()
  const declined = completeDemoPayment([booking], [], booking.id, 'real_card')
  assert.match(declined.error, /demo payment method/)

  const paid = completeDemoPayment([booking], [], booking.id, 'demo_transfer')
  const repeated = completeDemoPayment(paid.bookings, [], booking.id, 'demo_transfer')
  assert.equal(repeated.booking.paymentReference, paid.booking.paymentReference)
  assert.equal(repeated.bookings.length, 1)
})
