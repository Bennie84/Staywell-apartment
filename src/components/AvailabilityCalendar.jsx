import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { isRangeAvailable } from '../availability'
import { isDateInRange, today } from '../utils'

export function AvailabilityCalendar({ bookings, blockedDates, apartmentId, checkIn, checkOut, setCheckIn, setCheckOut }) {
  const [calendarToday] = useState(() => new Date())
  const [month, setMonth] = useState(() => new Date(calendarToday.getFullYear(), calendarToday.getMonth(), 1))
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
  const daysCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const reserved = bookings.filter((booking) => booking.apartmentId === apartmentId && booking.status === 'confirmed')
  const blocks = blockedDates.filter((block) => block.apartmentId === apartmentId)
  const iso = (day) => `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const bookedNight = (date) => reserved.some((booking) => isDateInRange(date, booking.checkIn, booking.checkOut)) || blocks.some((block) => isDateInRange(date, block.start, block.end))
  const chooseDate = (date) => {
    if (!checkIn || checkOut || date <= checkIn) { setCheckIn(date); setCheckOut(''); return }
    if (!isRangeAvailable(apartmentId, checkIn, date, reserved, blocks)) {
      setCheckIn(date)
      setCheckOut('')
      return
    }
    setCheckOut(date)
  }
  const currentMonth = calendarToday.getMonth() === month.getMonth() && calendarToday.getFullYear() === month.getFullYear()
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  return (
    <div className="availability-calendar">
      <div className="calendar-heading"><button className="icon-button" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={currentMonth}><ChevronLeft size={18} /></button><strong>{month.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</strong><button className="icon-button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={18} /></button></div>
      <div className="calendar-grid">{weekDays.map((name) => <span className="calendar-weekday" key={name}>{name}</span>)}{Array.from({ length: firstDay }, (_, index) => <span key={`empty-${index}`} />)}
        {Array.from({ length: daysCount }, (_, index) => {
          const date = iso(index + 1)
          const isPast = date < today()
          const isBooked = bookedNight(date)
          const isStart = date === checkIn
          const isEnd = date === checkOut
          const inSelection = checkIn && checkOut && date > checkIn && date < checkOut
          const isBoundaryCheckout = checkIn && !checkOut && date > checkIn && (reserved.some((booking) => booking.checkIn === date) || blocks.some((block) => block.start === date))
          const disabled = isPast || isBooked && !isBoundaryCheckout || checkIn && !checkOut && date <= checkIn
          return <button key={date} type="button" className={`calendar-day ${isBooked ? 'booked-day' : ''} ${isStart || isEnd ? 'selected-day' : ''} ${inSelection ? 'range-day' : ''}`} disabled={disabled} onClick={() => chooseDate(date)} aria-label={`${date}${isBooked ? ', unavailable' : ', available'}`}>{index + 1}</button>
        })}
      </div>
      <div className="calendar-legend"><span><i className="legend-available" /> Available</span><span><i className="legend-booked" /> Booked</span><span><i className="legend-selected" /> Your dates</span></div>
      <p className="calendar-hint">Choose a check-in, then check-out date. Booked nights can’t be selected.</p>
    </div>
  )
}
