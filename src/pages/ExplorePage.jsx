import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ChevronDown, Compass, SlidersHorizontal } from 'lucide-react'
import { dayAfter, tomorrow } from '../data'
import { isRangeAvailable } from '../availability'
import { money } from '../utils'
import { ApartmentCard } from '../components/ApartmentCard'
import { PageShell, SearchBar } from '../components/SiteChrome'

export function ExplorePage({ apartments, bookings, blockedDates, favorites, toggleFavorite }) {
  const [params, setParams] = useSearchParams()
  const location = params.get('location') || ''
  const [type, setType] = useState('')
  const [bedrooms, setBedrooms] = useState('')
  const [maxPrice, setMaxPrice] = useState(300000)
  const [amenity, setAmenity] = useState('')
  const [sort, setSort] = useState('featured')
  const [limit, setLimit] = useState(6)
  const [showFilters, setShowFilters] = useState(false)
  const filterActive = Boolean(location || type || bedrooms || amenity || maxPrice < 300000)
  const checkIn = params.get('checkIn') || ''
  const checkOut = params.get('checkOut') || ''
  const guests = Number(params.get('guests') || 0)
  const setLocation = (value) => setParams((current) => {
    const next = new URLSearchParams(current)
    if (value) next.set('location', value)
    else next.delete('location')
    return next
  })
  const filtered = useMemo(() => {
    const results = apartments.filter((apartment) => {
      const matchesLocation = !location || apartment.location.toLowerCase().includes(location.toLowerCase()) || apartment.area.toLowerCase().includes(location.toLowerCase())
      const dateConflict = checkIn && checkOut && !isRangeAvailable(apartment.id, checkIn, checkOut, bookings, blockedDates)
      return matchesLocation && (!guests || apartment.guests >= guests) && !dateConflict && (!type || apartment.type === type) && (!bedrooms || apartment.bedrooms >= Number(bedrooms)) && (!amenity || apartment.amenities.includes(amenity)) && apartment.price <= maxPrice
    })
    if (sort === 'price-low') results.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') results.sort((a, b) => b.price - a.price)
    if (sort === 'rating') results.sort((a, b) => b.rating - a.rating)
    if (sort === 'newest') results.sort((a, b) => b.newest - a.newest)
    if (sort === 'featured') results.sort((a, b) => Number(b.featured) - Number(a.featured))
    return results
  }, [apartments, bookings, blockedDates, checkIn, checkOut, guests, location, type, bedrooms, amenity, maxPrice, sort])
  const clear = () => { setType(''); setBedrooms(''); setAmenity(''); setMaxPrice(300000); setParams({}) }
  return (
    <PageShell>
      <main className="explore-page page-container">
        <div className="page-kicker"><span className="eyebrow">The Staywell collection</span><span>Thoughtful stays, right where you need them.</span></div>
        <div className="explore-title-row"><div><h1>Find your <em>somewhere.</em></h1><p>Good spaces in Gwarinpa, Abuja.</p></div><span className="listing-count">{filtered.length} places to stay</span></div>
        <div className="explore-search"><SearchBar key={`${location}|${checkIn}|${checkOut}|${guests}`} initialLocation={location} initialCheckIn={checkIn || tomorrow()} initialCheckOut={checkOut || dayAfter()} initialGuests={String(guests || 2)} /></div>
        <div className="listing-toolbar"><button className={`filter-toggle ${showFilters ? 'selected' : ''}`} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} /> Filters {filterActive && <span className="filter-count">●</span>}</button><div className="sort-control"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Our favourites</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option><option value="newest">Newest first</option></select><ChevronDown size={14} /></div></div>
        <div className="listing-layout">
          <AnimatePresence>{showFilters && <motion.aside className="filter-panel" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
            <div className="filter-head"><h3>Make it yours</h3><button className="text-button" onClick={clear}>Clear all</button></div>
            <label className="filter-label">Neighbourhood<select value={location} onChange={(event) => setLocation(event.target.value)}><option value="">Anywhere in Abuja</option><option value="Gwarinpa">Gwarinpa</option></select></label>
            <label className="filter-label">Type of stay<select value={type} onChange={(event) => setType(event.target.value)}><option value="">All spaces</option>{[...new Set(apartments.map((apartment) => apartment.type))].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="filter-label">Bedrooms<select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)}><option value="">Any number</option><option value="1">1 or more</option><option value="2">2 or more</option><option value="3">3 or more</option></select></label>
            <label className="filter-label">Maximum price <span>{money(maxPrice)} / night</span><input type="range" min="50000" max="300000" step="5000" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /></label>
            <label className="filter-label">A little extra<select value={amenity} onChange={(event) => setAmenity(event.target.value)}><option value="">Any amenities</option>{['Pool', 'Gym', 'Workspace', 'Free parking', 'Balcony'].map((item) => <option key={item}>{item}</option>)}</select></label>
          </motion.aside>}</AnimatePresence>
          <div className="listing-results">{filtered.length ? <div className="stay-grid explore-grid">{filtered.slice(0, limit).map((apartment) => <ApartmentCard key={apartment.id} apartment={apartment} bookings={bookings} blockedDates={blockedDates} favorite={favorites.includes(apartment.id)} onFavorite={toggleFavorite} checkIn={checkIn || tomorrow()} checkOut={checkOut || dayAfter()} />)}</div> : <div className="empty-state"><Compass size={27} /><h3>No places found just yet</h3><p>Try a different neighbourhood or clear a filter to see more stays.</p><button className="text-link" onClick={clear}>Clear your filters <ArrowRight size={15} /></button></div>}
            {filtered.length > limit && <button className="button button-outline load-more" onClick={() => setLimit(limit + 6)}>Show me more places <ArrowDown size={15} /></button>}</div>
        </div>
      </main>
    </PageShell>
  )
}
