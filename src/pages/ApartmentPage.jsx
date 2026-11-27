import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Coffee, ChevronDown, KeyRound, MapPin, ShieldCheck, Star, Wifi } from 'lucide-react'
import { nightsBetween } from '../availability'
import { formatDate, money } from '../utils'
import { PageShell } from '../components/SiteChrome'
import { AvailabilityCalendar } from '../components/AvailabilityCalendar'
import { ApartmentMap } from '../components/ApartmentMap'

export function ApartmentPage({ apartments, bookings, blockedDates }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const apartment = apartments.find((item) => item.id === id)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [notice, setNotice] = useState('')
  if (!apartment) return <PageShell><div className="not-found"><h1>This stay has moved.</h1><Link to="/explore" className="text-link">Explore all stays <ArrowRight size={16} /></Link></div></PageShell>
  const nightCount = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0
  const invalidRange = nightCount < 1 || guests > apartment.guests
  const reserve = () => {
    if (invalidRange) { setNotice(guests > apartment.guests ? `This stay welcomes up to ${apartment.guests} guests.` : 'Choose your check-in and check-out dates to continue.'); return }
    navigate(`/booking/${apartment.id}?${new URLSearchParams({ checkIn, checkOut, guests: String(guests) })}`)
  }
  return (
    <PageShell>
      <main className="detail-page page-container">
        <Link to="/explore" className="back-link"><ArrowLeft size={15} /> All stays</Link>
        <div className="detail-title-row"><div><span className="eyebrow">{apartment.area} · Abuja</span><h1>{apartment.name}</h1><p><MapPin size={15} /> {apartment.address || apartment.location} <span className="detail-dot">·</span> <Star size={14} fill="currentColor" /> {apartment.rating} <span className="muted">({apartment.reviews} thoughtful reviews)</span></p></div><button className="share-link" onClick={() => navigator.clipboard?.writeText(window.location.href)}><ArrowUpRight size={16} /> Share</button></div>
        <div className="gallery-grid"><div className="gallery-main"><img src={apartment.gallery[0] || apartment.image} alt={`${apartment.name}, living room`} /></div><div className="gallery-side"><img src={apartment.gallery[1] || apartment.image} alt={`${apartment.name}, interior`} /><img src={apartment.gallery[2] || apartment.image} alt={`${apartment.name}, detail`} /><span className="gallery-label">A closer look at your stay</span></div></div>
        <div className="detail-layout"><div className="detail-main">
          <div className="detail-intro"><div><h2>A little room to feel at home.</h2><p>{apartment.guests} guests <span>·</span> {apartment.bedrooms} bedrooms <span>·</span> {apartment.bathrooms} bathrooms <span>·</span> {apartment.size} m²</p></div><div className="host-avatar">S</div></div>
          <p className="detail-description">{apartment.description}</p>
          <div className="detail-highlights"><div><Wifi size={20} /><span><strong>Stay connected</strong><small>Fast, reliable Wi-Fi</small></span></div><div><KeyRound size={20} /><span><strong>Easy arrival</strong><small>Self check-in</small></span></div><div><Coffee size={20} /><span><strong>Settle in</strong><small>Thoughtful essentials</small></span></div></div>
          <section className="detail-section"><h2>Everything you need</h2><div className="amenity-list">{apartment.amenities.map((item) => <span key={item}><Check size={15} /> {item}</span>)}</div></section>
          <section className="detail-section"><h2>Choose your dates</h2><p className="section-subtitle">A little look at what’s available for this stay.</p><AvailabilityCalendar bookings={bookings} blockedDates={blockedDates} apartmentId={apartment.id} checkIn={checkIn} checkOut={checkOut} setCheckIn={setCheckIn} setCheckOut={setCheckOut} /><div className="date-summary"><span><small>Check in</small><strong>{formatDate(checkIn)}</strong></span><ArrowRight size={17} /><span><small>Check out</small><strong>{formatDate(checkOut)}</strong></span></div></section>
          <section className="detail-section"><h2>Find your way here</h2><p className="section-subtitle">{apartment.location}</p><ApartmentMap apartment={apartment} /></section>
          <section className="detail-section house-rules"><h2>Good to know</h2><p>{apartment.rules}</p><Link to="/contact" className="text-link">Ask us a question <ArrowRight size={15} /></Link></section>
        </div>
        <aside className="booking-card"><div className="booking-card-price"><div><strong>{money(apartment.price)}</strong> <span>/ night</span></div><span className="rating"><Star size={13} fill="currentColor" /> {apartment.rating}</span></div><p className="booking-card-intro">Make this your next little getaway.</p>
          <label className="booking-select-label">Guests<select value={guests} onChange={(event) => setGuests(Number(event.target.value))}>{Array.from({ length: apartment.guests }, (_, index) => <option key={index} value={index + 1}>{index + 1} {index === 0 ? 'guest' : 'guests'}</option>)}</select><ChevronDown size={14} /></label>
          {checkIn && checkOut && nightCount > 0 && <div className="price-breakdown"><span>{money(apartment.price)} × {nightCount} {nightCount === 1 ? 'night' : 'nights'}</span><strong>{money(apartment.price * nightCount)}</strong></div>}
          <button className="button button-dark reserve-button" onClick={reserve}>Reserve your stay <ArrowRight size={16} /></button>
          <small className="booking-reassurance"><ShieldCheck size={14} /> You won’t be charged just yet</small>
          {notice && <p className="form-error" role="alert">{notice}</p>}
        </aside></div>
      </main>
    </PageShell>
  )
}
