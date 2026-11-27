import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Star } from 'lucide-react'
import { dayAfter, tomorrow } from '../data'
import { isRangeAvailable } from '../availability'
import { money } from '../utils'

export function ApartmentCard({ apartment, bookings, blockedDates, onFavorite, favorite, checkIn = tomorrow(), checkOut = dayAfter() }) {
  const available = isRangeAvailable(apartment.id, checkIn, checkOut, bookings, blockedDates)
  return (
    <motion.article className="stay-card" layout whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
      <div className="stay-card-image-wrap">
        <Link to={`/apartment/${apartment.id}`} className="stay-card-image-link" aria-label={`View ${apartment.name}`}>
          <img className="stay-card-image" src={apartment.image} alt={apartment.name} loading="lazy" />
        </Link>
        {apartment.featured && <span className="image-tag">Guest favourite</span>}
        <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} onClick={() => onFavorite(apartment.id)} aria-label={favorite ? 'Remove from saved stays' : 'Save this stay'}><Heart size={18} fill={favorite ? 'currentColor' : 'none'} /></button>
      </div>
      <Link to={`/apartment/${apartment.id}`} className="stay-card-content">
        <div className="stay-card-title-row"><h3>{apartment.name}</h3><span className="rating"><Star size={13} fill="currentColor" /> {apartment.rating}</span></div>
        <p className="stay-location">{apartment.location} <span>·</span> {apartment.bedrooms} {apartment.bedrooms === 1 ? 'bedroom' : 'bedrooms'}</p>
        <div className="stay-card-bottom"><p><strong>{money(apartment.price)}</strong> <span>/ night</span></p><span className={`availability-dot ${available ? '' : 'unavailable'}`}>{available ? 'Available' : 'Dates booked'}</span></div>
      </Link>
    </motion.article>
  )
}
