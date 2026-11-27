import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ImagePlus, X } from 'lucide-react'

const MAX_IMAGE_SIZE = 2 * 1024 * 1024

export default function ListingEditor({ listing, onClose, onSave }) {
  const [image, setImage] = useState(listing.image || '')
  const [imageError, setImageError] = useState('')
  const [formError, setFormError] = useState('')

  const selectImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setImageError('Choose an image file.')
      return
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageError('Choose an image smaller than 2 MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setImageError('We couldn’t read that image. Please try another file.')
        return
      }
      setImage(reader.result)
      setImageError('')
    }
    reader.onerror = () => setImageError('We couldn’t read that image. Please try another file.')
    reader.readAsDataURL(file)
  }

  const submit = (event) => {
    event.preventDefault()
    if (imageError) {
      setFormError('Fix the photo upload issue before saving this stay.')
      return
    }
    if (!image) {
      setFormError('Add a photo by uploading an image or providing an image URL.')
      return
    }
    onSave(new FormData(event.currentTarget), image)
  }

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.form
          className="listing-modal"
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          exit={{ y: 18 }}
          onSubmit={submit}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="modal-heading">
            <div>
              <span className="eyebrow">A good place to stay</span>
              <h2>{listing.id ? 'Edit your stay' : 'Add a new stay'}</h2>
            </div>
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close editor">
              <X size={19} />
            </button>
          </div>
          <div className="form-grid">
            <label className="full-field">Stay name<input name="name" defaultValue={listing.name || ''} required /></label>
            <label>Neighbourhood<input name="area" defaultValue={listing.area || 'Gwarinpa'} required /></label>
            <label>Type<select name="type" defaultValue={listing.type || 'Apartment'}>{['Apartment', 'Penthouse', 'Residence', 'Loft', 'Suite', 'Studio'].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="full-field">Precise address<input name="address" defaultValue={listing.address || 'Gwarinpa, Abuja'} required /></label>
            <label>Latitude<input name="lat" type="number" step="any" defaultValue={listing.lat ?? 9.1072} required /></label>
            <label>Longitude<input name="lng" type="number" step="any" defaultValue={listing.lng ?? 7.3978} required /></label>
            <label>Price per night<input name="price" type="number" min="1" defaultValue={listing.price || ''} required /></label>
            <label>Guest capacity<input name="guests" type="number" min="1" max="20" defaultValue={listing.guests || 2} required /></label>
            <label>Bedrooms<input name="bedrooms" type="number" min="1" max="20" defaultValue={listing.bedrooms || 1} required /></label>
            <label className="full-field photo-url-field">
              Photo URL <span>or upload an image below</span>
              <input name="imageUrl" type="url" value={image.startsWith('data:') ? '' : image} onChange={(event) => { setImage(event.target.value); setImageError(''); setFormError('') }} placeholder="https://…" />
            </label>
            <div className="photo-upload-field full-field">
              <label className="photo-upload-button">
                <ImagePlus size={17} /> Choose image from device
                <input type="file" accept="image/*" onChange={selectImage} />
              </label>
              <span className="photo-upload-hint">JPG, PNG, GIF or WebP · up to 2 MB</span>
              {image && <img className="photo-preview" src={image} alt="Listing photo preview" />}
              {imageError && <p className="form-error" role="alert">{imageError}</p>}
            </div>
            <label className="full-field">A little about this stay<textarea name="description" rows="3" defaultValue={listing.description || ''} required /></label>
          </div>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="modal-actions">
            <button className="button button-outline" type="button" onClick={onClose}>Not now</button>
            <button className="button button-dark" type="submit">Save this stay <Check size={15} /></button>
          </div>
        </motion.form>
      </motion.div>
    </AnimatePresence>
  )
}
