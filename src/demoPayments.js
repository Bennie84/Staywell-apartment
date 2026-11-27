import { isRangeAvailable } from './availability.js'
import { today } from './utils.js'

const demoMethods = new Set(['demo_card', 'demo_transfer'])

export const completeDemoPayment = (bookings, blockedDates, bookingId, method) => {
  const booking = bookings.find((item) => item.id === bookingId)
  if (!booking) return { error: 'We couldn’t find this reservation.' }
  if (booking.paymentStatus === 'paid' && booking.status === 'confirmed') {
    return { bookings, booking }
  }
  if (booking.status !== 'pending_payment') {
    return { error: 'This reservation is not awaiting payment.' }
  }
  if (!demoMethods.has(method)) {
    return { error: 'Choose a demo payment method to continue.' }
  }
  if (!isRangeAvailable(booking.apartmentId, booking.checkIn, booking.checkOut, bookings.filter((item) => item.id !== bookingId), blockedDates)) {
    return { error: 'These dates are no longer available. Please contact the host before trying again.' }
  }

  const paidBooking = {
    ...booking,
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: method,
    paymentReference: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    paidAt: today(),
  }
  return {
    bookings: bookings.map((item) => item.id === bookingId ? paidBooking : item),
    booking: paidBooking,
  }
}
