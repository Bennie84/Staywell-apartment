import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, MapPin, Menu, Search, Users, X } from 'lucide-react'
import { dayAfter, tomorrow } from '../data'
import { currentYear, today } from '../utils'

const navItems = [
  { to: '/explore', label: 'Stay' },
  { to: '/about', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Staywell home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><span /></span>
          <span>staywell<span className="brand-period">.</span></span>
        </Link>
        <nav className={`main-nav ${open ? 'nav-open' : ''}`}>
          {navItems.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <Link className="mobile-nav-link" to="/admin" onClick={() => setOpen(false)}>Host dashboard</Link>
        </nav>
        <div className="header-actions">
          <Link className="host-link" to="/admin">Host dashboard</Link>
          <Link className="button button-dark header-cta" to="/explore">Find a stay <ArrowUpRight size={15} /></Link>
        </div>
        <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><span /></span><span>staywell<span className="brand-period">.</span></span>
          </Link>
          <p>Thoughtful stays for the moments that matter. Find your own little corner of Abuja.</p>
          <div className="social-row"><a href="https://instagram.com" aria-label="Instagram">ig</a><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a></div>
        </div>
        <div className="footer-links"><h4>Discover</h4><Link to="/explore">All stays</Link><Link to="/about">Our story</Link><Link to="/contact">Get in touch</Link></div>
        <div className="footer-links"><h4>For your stay</h4><Link to="/explore">How it works</Link><Link to="/contact">Frequently asked</Link><Link to="/admin">Host with us</Link></div>
        <div className="newsletter">
          <h4>A little note from us</h4><p>New stays, thoughtful guides and good things in Abuja.</p>
          {subscribed ? <p className="subscribe-success"><Check size={16} /> You’re on the list. Thank you.</p> : (
            <form onSubmit={(event) => { event.preventDefault(); if (email.includes('@')) setSubscribed(true) }}>
              <label className="sr-only" htmlFor="newsletter-email">Your email</label>
              <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <button aria-label="Subscribe"><ArrowRight size={17} /></button>
            </form>
          )}
        </div>
      </div>
      <div className="footer-bottom"><span>© {currentYear} Staywell Stays</span><span>Made for a little more ease in Abuja.</span><Link to="/admin">Host access</Link></div>
    </footer>
  )
}

export function PageShell({ children }) {
  return <><Header />{children}<Footer /></>
}

export function SearchBar({ initialLocation = '', initialCheckIn = tomorrow(), initialCheckOut = dayAfter(), initialGuests = '2' }) {
  const [location, setLocation] = useState(() => initialLocation)
  const [checkIn, setCheckIn] = useState(() => initialCheckIn)
  const [checkOut, setCheckOut] = useState(() => initialCheckOut)
  const [guests, setGuests] = useState(() => initialGuests)
  const navigate = useNavigate()
  const submit = (event) => {
    event.preventDefault()
    const query = new URLSearchParams()
    if (location) query.set('location', location)
    if (checkIn) query.set('checkIn', checkIn)
    if (checkOut) query.set('checkOut', checkOut)
    if (guests) query.set('guests', guests)
    navigate(`/explore?${query.toString()}`)
  }
  return (
    <form className="search-bar" onSubmit={submit}>
      <label className="search-field location-field"><MapPin size={18} /><span><small>Where to?</small><select value={location} onChange={(event) => setLocation(event.target.value)}><option value="">All of Abuja</option><option value="Gwarinpa">Gwarinpa</option></select></span></label>
      <label className="search-field"><CalendarDays size={18} /><span><small>Check in</small><input type="date" min={today()} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} required /></span></label>
      <label className="search-field"><CalendarDays size={18} /><span><small>Check out</small><input type="date" min={checkIn || today()} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} required /></span></label>
      <label className="search-field guest-field"><Users size={18} /><span><small>Who’s coming?</small><select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option><option value="6">6 guests</option></select></span></label>
      <button className="search-submit" aria-label="Search stays"><Search size={20} /><span>Search stays</span></button>
    </form>
  )
}
