export const nightsBetween = (start, end) => Math.round((new Date(`${end}T12:00:00`) - new Date(`${start}T12:00:00`)) / 86400000)

export const overlaps = (aStart, aEnd, bStart, bEnd) => aStart < bEnd && aEnd > bStart

export const isRangeAvailable = (apartmentId, start, end, bookings, blockedDates) => {
  if (!start || !end || end <= start) return false
  const hasConfirmedBooking = bookings.some((booking) => booking.apartmentId === apartmentId && booking.status === 'confirmed' && overlaps(start, end, booking.checkIn, booking.checkOut))
  const hasManualBlock = blockedDates.some((block) => block.apartmentId === apartmentId && overlaps(start, end, block.start, block.end))
  return !hasConfirmedBooking && !hasManualBlock
}
