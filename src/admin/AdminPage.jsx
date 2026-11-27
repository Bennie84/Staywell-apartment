import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, Compass, Home, LockKeyhole, LogOut, Plus, Sparkles, X } from 'lucide-react'
import { dayAfter, tomorrow } from '../data'
import { isRangeAvailable } from '../availability'
import { formatDate, money, storage, today } from '../utils'
import { AvailabilityCalendar } from '../components/AvailabilityCalendar'
import { BookingTable } from './BookingTable'
import ListingEditor from './ListingEditor'

export function AdminPage({ apartments, setApartments, bookings, setBookings, blockedDates, setBlockedDates }) {
  const [admin, setAdmin] = useState(() => storage.get('admin', false))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [tab, setTab] = useState('overview')
  const [selectedApartment, setSelectedApartment] = useState(apartments[0]?.id || '')
  const [listingModal, setListingModal] = useState(null)
  const [blockForm, setBlockForm] = useState({ start: tomorrow(), end: dayAfter() })
  const [blockMessage, setBlockMessage] = useState('')
  const pending = bookings.filter((booking) => booking.status === 'pending').length
  const confirmed = bookings.filter((booking) => booking.status === 'confirmed').length
  const updateBooking = (id, status) => {
    if (status === 'confirmed') {
      const target = bookings.find((booking) => booking.id === id)
      const conflict = target && !isRangeAvailable(target.apartmentId, target.checkIn, target.checkOut, bookings.filter((booking) => booking.id !== id), blockedDates)
      if (conflict) { window.alert('This reservation overlaps confirmed dates or a manual date block. Resolve the calendar conflict before approving.'); return }
    }
    setBookings(bookings.map((booking) => booking.id === id ? { ...booking, status } : booking))
  }
  const login = (event) => {
    event.preventDefault()
    if (email.toLowerCase() === 'admin@staywell.com' && password === 'staywell123') { storage.set('admin', true); setAdmin(true); setLoginError('') }
    else setLoginError('That email and password don’t match our demo admin account.')
  }
  const saveListing = (form, image) => {
    const item = { id: listingModal?.id || `stay-${Date.now()}`, name: form.get('name'), area: form.get('area'), address: form.get('address'), location: form.get('address'), type: form.get('type'), price: Number(form.get('price')), guests: Number(form.get('guests')), bedrooms: Number(form.get('bedrooms')), bathrooms: Number(form.get('bedrooms')), size: 78, rating: 5, reviews: 0, featured: false, newest: Date.now(), lat: Number(form.get('lat')), lng: Number(form.get('lng')), image, gallery: [image, image, image], description: form.get('description'), amenities: ['Fast Wi-Fi', 'Air conditioning', 'Kitchen'], rules: 'No smoking · No parties' }
    setApartments(listingModal?.id ? apartments.map((apartment) => apartment.id === item.id ? { ...apartment, ...item } : apartment) : [item, ...apartments])
    setListingModal(null)
  }
  const createBlock = (event) => {
    event.preventDefault()
    setBlockMessage('')
    if (blockForm.end <= blockForm.start) { setBlockMessage('Choose an end date after the start date.'); return }
    const conflict = !isRangeAvailable(selectedApartment, blockForm.start, blockForm.end, bookings, [])
    if (conflict) { setBlockMessage('Those dates overlap a confirmed guest booking.'); return }
    setBlockedDates([...blockedDates, { id: `BL-${Date.now()}`, apartmentId: selectedApartment, start: blockForm.start, end: blockForm.end }])
    setBlockMessage('Dates blocked. They are no longer available to guests.')
  }
  const removeBlock = (id) => setBlockedDates(blockedDates.filter((block) => block.id !== id))
  if (!admin) return <main className="admin-login-page"><Link to="/" className="brand admin-brand"><span className="brand-mark"><span /></span><span>staywell<span className="brand-period">.</span></span></Link><div className="admin-login-card"><div className="admin-login-icon"><LockKeyhole size={22} /></div><span className="eyebrow">A space for the people behind the stay</span><h1>Welcome <em>back.</em></h1><p>Sign in to your Staywell host dashboard.</p><form onSubmit={login}><label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@staywell.ng" required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" required /></label>{loginError && <p className="form-error" role="alert">{loginError}</p>}<button className="button button-dark" type="submit">Sign in to dashboard <ArrowRight size={16} /></button></form><div className="demo-credentials"><strong>Demo access</strong><span>admin@staywell.com</span><span>staywell123</span></div><Link to="/" className="back-link"><ArrowLeft size={14} /> Back to staywell.ng</Link></div><small className="admin-demo-note">Frontend demo only · Connect a secure authentication service before production.</small></main>
  return <div className="admin-app"><aside className="admin-sidebar"><Link className="brand" to="/"><span className="brand-mark"><span /></span><span>staywell<span className="brand-period">.</span></span></Link><span className="admin-sidebar-label">HOST DASHBOARD</span><nav>{[['overview', Home, 'Overview'], ['apartments', Compass, 'Your stays'], ['bookings', CalendarDays, 'Reservations'], ['calendar', Clock3, 'Availability']].map(([value, Icon, label]) => <button key={value} className={tab === value ? 'admin-nav-active' : ''} onClick={() => setTab(value)}><Icon size={17} />{label}{value === 'bookings' && pending > 0 && <span className="admin-badge">{pending}</span>}</button>)}</nav><div className="admin-sidebar-bottom"><div className="admin-user-avatar">S</div><div><strong>Staywell host</strong><small>Property manager</small></div><button className="icon-button" aria-label="Sign out" onClick={() => { storage.set('admin', false); setAdmin(false) }}><LogOut size={16} /></button></div></aside>
    <main className="admin-content"><header className="admin-topbar"><div><span className="eyebrow">Your space, in good hands</span><h1>{tab === 'overview' ? 'Good afternoon.' : tab === 'apartments' ? 'Your stays.' : tab === 'bookings' ? 'Reservations.' : 'Availability.'}</h1></div><Link className="button button-outline" to="/" target="_blank">View website <ArrowUpRight size={15} /></Link></header>
      {tab === 'overview' && <><div className="admin-welcome"><div><span>YOUR DASHBOARD AT A GLANCE</span><h2>Little details, all in one place.</h2><p>Here’s how things are looking across your Staywell stays.</p></div><div className="admin-welcome-art"><Home size={43} /></div></div><div className="stats-grid"><div className="stat-card"><span>All stays</span><strong>{apartments.length}</strong><small><Home size={14} /> thoughtfully hosted</small></div><div className="stat-card"><span>Total reservations</span><strong>{bookings.length}</strong><small><CalendarDays size={14} /> across your collection</small></div><div className="stat-card"><span>Confirmed stays</span><strong>{confirmed}</strong><small><Check size={14} /> on the calendar</small></div><div className="stat-card"><span>Needs a look</span><strong>{pending}</strong><small><Clock3 size={14} /> waiting for your reply</small></div></div><div className="admin-two-column"><div className="admin-panel"><div className="admin-panel-heading"><div><h2>Latest reservations</h2><p>Recent guest activity</p></div><button className="text-link" onClick={() => setTab('bookings')}>See all <ArrowRight size={15} /></button></div><BookingTable bookings={bookings.slice(0, 4)} apartments={apartments} onStatus={updateBooking} compact /></div><div className="admin-panel admin-tips"><span className="reason-icon"><Sparkles size={19} /></span><h2>A lovely stay starts here.</h2><p>Keep your listings up to date and your calendar fresh so guests can find their perfect stay.</p><button className="text-link" onClick={() => setTab('apartments')}>Manage your stays <ArrowRight size={15} /></button></div></div></>}
      {tab === 'apartments' && <section className="admin-panel admin-manage"><div className="admin-panel-heading"><div><h2>Your stays</h2><p>Keep your lovely places looking their best.</p></div><button className="button button-dark" onClick={() => setListingModal({})}><Plus size={16} /> Add a stay</button></div><div className="admin-listing-table">{apartments.map((apartment) => <div className="admin-listing-row" key={apartment.id}><img src={apartment.image} alt="" /><div className="admin-listing-name"><strong>{apartment.name}</strong><small>{apartment.location} · {apartment.type}</small></div><span>{money(apartment.price)} <small>/ night</small></span><span className="admin-row-actions"><button onClick={() => setListingModal(apartment)}>Edit</button><button className="delete-action" onClick={() => { if (window.confirm(`Remove ${apartment.name} from your stays?`)) setApartments(apartments.filter((item) => item.id !== apartment.id)) }}>Remove</button></span></div>)}</div></section>}
      {tab === 'bookings' && <section className="admin-panel admin-manage"><div className="admin-panel-heading"><div><h2>Guest reservations</h2><p>Review and look after every stay.</p></div><span className="status-pill status-pending">{pending} need a reply</span></div><BookingTable bookings={bookings} apartments={apartments} onStatus={updateBooking} /></section>}
      {tab === 'calendar' && <section className="admin-panel admin-manage"><div className="admin-panel-heading"><div><h2>Keep your calendar fresh</h2><p>See confirmed bookings and block dates when a stay isn’t available.</p></div></div><div className="availability-admin-layout"><div><label className="filter-label">Choose a stay<select value={selectedApartment} onChange={(event) => setSelectedApartment(event.target.value)}>{apartments.map((apartment) => <option key={apartment.id} value={apartment.id}>{apartment.name}</option>)}</select></label><AvailabilityCalendar bookings={bookings} blockedDates={blockedDates} apartmentId={selectedApartment} checkIn="" checkOut="" setCheckIn={() => {}} setCheckOut={() => {}} /></div><div><form className="block-date-form" onSubmit={createBlock}><h3>Block dates manually</h3><p>Guests won’t be able to book this stay during these dates.</p><label>From<input type="date" min={today()} value={blockForm.start} onChange={(event) => setBlockForm({ ...blockForm, start: event.target.value })} required /></label><label>Until<input type="date" min={blockForm.start} value={blockForm.end} onChange={(event) => setBlockForm({ ...blockForm, end: event.target.value })} required /></label><button className="button button-dark">Block these dates <LockKeyhole size={15} /></button>{blockMessage && <p className={blockMessage.startsWith('Dates blocked') ? 'form-success-text' : 'form-error'}>{blockMessage}</p>}</form><div className="blocked-list"><h3>Manually blocked dates</h3>{blockedDates.filter((block) => block.apartmentId === selectedApartment).length ? blockedDates.filter((block) => block.apartmentId === selectedApartment).map((block) => <div key={block.id}><span>{formatDate(block.start)} — {formatDate(block.end)}</span><button onClick={() => removeBlock(block.id)} aria-label="Remove blocked dates"><X size={15} /></button></div>) : <p>No manual blocks. This stay is open for guests.</p>}</div></div></div></section>}
    </main>
    {listingModal && <ListingEditor listing={listingModal} onClose={() => setListingModal(null)} onSave={saveListing} />}
  </div>
}
