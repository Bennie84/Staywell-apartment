import L from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { ArrowUpRight, MapPin } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import './Map.css'

export function ApartmentMap({ apartment }) {
  const pin = L.divIcon({
    className: 'stay-map-pin',
    html: '<span></span>',
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  })
  const directionsUrl = `https://www.openstreetmap.org/?mlat=${apartment.lat}&mlon=${apartment.lng}#map=16/${apartment.lat}/${apartment.lng}`

  return (
    <div className="map-card">
      <div className="map-card-heading">
        <span className="map-location-icon"><MapPin size={17} /></span>
        <div><strong>{apartment.address || apartment.location}</strong><small>Approximate area shown for guest privacy</small></div>
        <a href={directionsUrl} target="_blank" rel="noreferrer">Open map <ArrowUpRight size={14} /></a>
      </div>
      <div className="map-frame">
        <MapContainer
          center={[apartment.lat, apartment.lng]}
          zoom={15}
          minZoom={12}
          maxZoom={19}
          scrollWheelZoom={false}
          className="apartment-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          <Marker position={[apartment.lat, apartment.lng]} icon={pin}>
            <Popup>{apartment.name}<br />{apartment.address || apartment.location}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}
