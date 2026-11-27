import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays, Check, LockKeyhole, ShieldCheck, Star, Users } from 'lucide-react'
import { dayAfter, tomorrow } from '../data'
import { nightsBetween } from '../availability'
import { formatDate, money, today } from '../utils'
import { PageShell } from '../components/SiteChrome'
import { DemoPaymentPanel } from '../components/DemoPaymentPanel'

export function BookingPage({ apartments, onReserve }) {
  const { id } = useParams()
  const [search] = useSearchParams()
  const apartment = apartments.find((item) => item.id === id)
  const [form, setForm] = useState({ name: '', email: '', phone: '', checkIn: search.get('checkIn') || tomorrow(), checkOut: search.get('checkOut') || dayAfter(), guests: Number(search.get('guests') || 2) })
  const [error, setError] = useState('')
  const nights = nightsBetween(form.checkIn, form.checkOut)
  if (!apartment) return <PageShell><div className="not-found"><h1>We couldn’t find that stay.</h1><Link to="/explore" className="text-link">Find another place <ArrowRight size={16} /></Link></div></PageShell>
  const update = (key) => (event) => setForm({ ...form, [key]: key === 'guests' ? Number(event.target.value) : event.target.value })
  const submit = (event) => {
    event.preventDefault()
    setError('')
    if (nights < 1) { setError('Check-out must be after check-in.'); return }
    const result = onReserve(apartment, { ...form, guestName: form.name })
    if (result.error) { setError(result.error); return }
    window.location.assign(`/confirmation/${result.id}`)
  }
  return <PageShell><main className="booking-page page-container"><Link className="back-link" to={`/apartment/${id}`}><ArrowLeft size={15} /> Back to your stay</Link><div className="booking-page-heading"><span className="eyebrow">One last little thing</span><h1>Make it <em>official.</em></h1><p>Share a few details and we’ll take it from here.</p></div><div className="booking-form-layout"><form className="guest-form" onSubmit={submit}>
    <div className="form-section"><span className="form-step">01</span><div className="form-section-body"><h2>Your details</h2><p>So we know who to welcome.</p><div className="form-grid"><label>Full name<input value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" required /></label><label>Email address<input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" required /></label><label className="full-field">Phone number<input type="tel" value={form.phone} onChange={update('phone')} placeholder="+234 800 000 0000" autoComplete="tel" required /></label></div></div></div>
    <div className="form-section"><span className="form-step">02</span><div className="form-section-body"><h2>Your stay</h2><p>Check your dates and the number of people staying.</p><div className="form-grid"><label>Check in<input type="date" min={today()} value={form.checkIn} onChange={update('checkIn')} required /></label><label>Check out<input type="date" min={form.checkIn || today()} value={form.checkOut} onChange={update('checkOut')} required /></label><label className="full-field">Guests<select value={form.guests} onChange={update('guests')}>{Array.from({ length: apartment.guests }, (_, index) => <option key={index} value={index + 1}>{index + 1} {index === 0 ? 'guest' : 'guests'}</option>)}</select></label></div></div></div>
    {error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark submit-booking" type="submit">Confirm my stay <ArrowRight size={16} /></button><p className="secure-note"><LockKeyhole size={13} /> Your details stay safe with us.</p>
  </form><aside className="booking-summary"><img src={apartment.image} alt={apartment.name} /><span className="eyebrow">{apartment.area} · Abuja</span><h2>{apartment.name}</h2><div className="summary-rating"><Star size={14} fill="currentColor" /> {apartment.rating} <span>· {apartment.reviews} reviews</span></div><div className="summary-dates"><span><small>Check in</small><strong>{formatDate(form.checkIn)}</strong></span><span><small>Check out</small><strong>{formatDate(form.checkOut)}</strong></span></div><div className="summary-row"><span>{money(apartment.price)} × {Math.max(nights, 0)} {nights === 1 ? 'night' : 'nights'}</span><strong>{money(apartment.price * Math.max(nights, 0))}</strong></div><div className="summary-row"><span>Service fee</span><strong>{money(0)}</strong></div><div className="summary-total"><span>Total</span><strong>{money(apartment.price * Math.max(nights, 0))}</strong></div><p className="summary-footnote"><ShieldCheck size={14} /> No hidden fees. Just a good stay.</p></aside></div></main></PageShell>
}

export function ConfirmationPage({ bookings, apartments, onPayment }) {
  const { id } = useParams()
  const booking = bookings.find((item) => item.id === id)
  const apartment = booking && apartments.find((item) => item.id === booking.apartmentId)
  if (!booking || !apartment) return <PageShell><div className="not-found"><h1>We couldn’t find that booking.</h1><Link to="/explore" className="text-link">Explore stays <ArrowRight size={16} /></Link></div></PageShell>
  const paid = booking.paymentStatus === 'paid'
  const confirmed = booking.status === 'confirmed'
  return (
    <PageShell>
      <main className="confirmation-page page-container">
        <motion.div className="confirmation-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="confirmation-check"><Check size={28} /></div>
          <span className="eyebrow">{paid ? 'Payment received' : confirmed ? 'Your reservation' : 'One last step'}</span>
          <h1>{paid || confirmed ? <>You’re going<br /><em>somewhere.</em></> : <>Almost<br /><em>there.</em></>}</h1>
          <p className="confirmation-message">
            {paid
              ? <>Your stay is confirmed. Booking details are ready for <strong>{booking.email}</strong>.</>
              : confirmed
                ? <>This reservation is confirmed for <strong>{booking.email}</strong>.</>
                : <>Your stay details are ready for <strong>{booking.email}</strong>. Complete the demo payment below to confirm your reservation.</>}
          </p>
          <div className="confirmation-stay">
            <img src={apartment.image} alt={apartment.name} />
            <div>
              <span>{apartment.address || apartment.location}</span>
              <h2>{apartment.name}</h2>
              <p><CalendarDays size={15} /> {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</p>
              <p><Users size={15} /> {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} <span>·</span> {nightsBetween(booking.checkIn, booking.checkOut)} nights</p>
            </div>
          </div>
          <div className="confirmation-total">
            <span>Booking reference <strong>{booking.id}</strong></span>
            <span>{paid ? 'Paid' : 'Total'} <strong>{money(booking.total)}</strong></span>
          </div>
          {booking.status === 'pending_payment'
            ? <DemoPaymentPanel amount={money(booking.total)} booking={booking} onPay={onPayment} />
            : paid && <DemoPaymentPanel amount={money(booking.total)} booking={booking} onPay={onPayment} />}
          <Link to="/explore" className="button button-dark confirmation-button">Find another little escape <ArrowRight size={16} /></Link>
        </motion.div>
      </main>
    </PageShell>
  )
}
