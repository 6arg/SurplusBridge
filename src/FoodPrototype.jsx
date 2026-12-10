import { useEffect, useState } from 'react'
import { Apple, CalendarDays, Carrot, CookingPot, Croissant, ImagePlus, MapPin, Pencil, Plus, Search, X } from 'lucide-react'
import { formatFoodError, getFoodImageUrl, getPreviewOffers, listPublishedFood, savePreviewOffers } from './lib/data.js'
import { isSupabaseConfigured } from './lib/supabase.js'

const categoryIcons = { produce: Carrot, bakery: Croissant, prepared: CookingPot, dairy: Apple, pantry: Apple }
const sampleIds = ['demo-bakery', 'demo-produce']
const emptyOffer = {
  title: '', description: '', category: '', quantity: '', unit: '', area: '', pickup_address: '',
  pickup_start: '', pickup_end: '', expiry_date: '', allergens: '', storage_notes: '', imageDataUrl: '', status: 'available'
}

function formatDate(value, language) {
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat(language, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(year, month - 1, day))
}

function FoodCard({ offer, copy, language }) {
  const Icon = categoryIcons[offer.category] || Apple
  return (
    <article className="food-card">
      <div className={`food-card-image category-${offer.category}`}>
        {offer.imageDataUrl || offer.imageUrl ? <img src={offer.imageDataUrl || offer.imageUrl} alt={copy.directory.imageAlt} loading="lazy" /> : <Icon size={38} strokeWidth={1.5} aria-hidden="true" />}
        {offer.isSample && <span className="sample-badge">{copy.directory.sampleBadge}</span>}
      </div>
      <div className="food-card-content">
        <div className="food-card-category">{copy.categories[offer.category]}</div>
        <h3>{offer.title}</h3>
        <p className="food-card-description">{offer.description}</p>
        <div className="food-card-quantity">{offer.quantity} {copy.units[offer.unit]}</div>
        <div className="food-card-meta"><span><MapPin size={14} aria-hidden="true" />{offer.area}</span><span><CalendarDays size={14} aria-hidden="true" />{copy.directory.expiry}: {formatDate(offer.expiryDate || offer.expiry_date, language)}</span></div>
        <div className="food-card-charity">{offer.charityName}</div>
      </div>
    </article>
  )
}

function OfferForm({ copy, offer, onClose, onSave }) {
  const [values, setValues] = useState(() => offer ? { ...emptyOffer, ...offer } : { ...emptyOffer })
  const [imageError, setImageError] = useState('')
  const [saveError, setSaveError] = useState(false)
  const labels = copy.form

  function update(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  async function readImage(file) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setImageError(labels.imageTypeError)
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError(labels.imageSizeError)
      return
    }
    setImageError('')
    try {
      if ('createImageBitmap' in window) {
        const bitmap = await createImageBitmap(file)
        const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(bitmap.width * scale)
        canvas.height = Math.round(bitmap.height * scale)
        canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        bitmap.close()
        setValues((current) => ({ ...current, imageDataUrl: canvas.toDataURL('image/webp', 0.8) }))
      } else {
        const reader = new FileReader()
        reader.onload = () => setValues((current) => ({ ...current, imageDataUrl: reader.result }))
        reader.onerror = () => setImageError(labels.imageProcessError)
        reader.readAsDataURL(file)
      }
    } catch {
      setImageError(labels.imageProcessError)
    }
  }

  function submit(event) {
    event.preventDefault()
    setSaveError(false)
    try {
      onSave({ ...values, quantity: Number(values.quantity), id: offer?.id || crypto.randomUUID(), status: offer?.status || 'available' })
    } catch {
      setSaveError(true)
    }
  }

  return (
    <div className="form-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="offer-dialog" role="dialog" aria-modal="true" aria-labelledby="offer-form-title">
        <div className="dialog-heading"><div><p className="eyebrow eyebrow-green">{copy.workspace.eyebrow}</p><h2 id="offer-form-title">{offer ? labels.editTitle : labels.newTitle}</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label={labels.cancel}><X size={19} aria-hidden="true" /></button></div>
        <form className="offer-form" onSubmit={submit}>
          <label className="form-field form-field-wide">{labels.title}<input name="title" value={values.title} onChange={update} required maxLength="90" /></label>
          <label className="form-field form-field-wide">{labels.description}<textarea name="description" value={values.description} onChange={update} required rows="3" maxLength="500" /></label>
          <label className="form-field">{labels.category}<select name="category" value={values.category} onChange={update} required><option value="" disabled>—</option>{Object.entries(copy.categories).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label className="form-field">{labels.quantity}<input name="quantity" value={values.quantity} onChange={update} type="number" min="0.1" step="any" required /></label>
          <label className="form-field">{labels.unit}<select name="unit" value={values.unit} onChange={update} required><option value="" disabled>—</option>{Object.entries(copy.units).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label className="form-field">{labels.area}<input name="area" value={values.area} onChange={update} required maxLength="100" /></label>
          <label className="form-field form-field-wide">{labels.pickupAddress}<input name="pickup_address" value={values.pickup_address} onChange={update} required maxLength="180" /></label>
          <label className="form-field">{labels.pickupStart}<input name="pickup_start" value={values.pickup_start} onChange={update} type="datetime-local" required /></label>
          <label className="form-field">{labels.pickupEnd}<input name="pickup_end" value={values.pickup_end} onChange={update} type="datetime-local" required /></label>
          <label className="form-field">{labels.expiryDate}<input name="expiry_date" value={values.expiry_date} onChange={update} type="date" required /></label>
          <label className="form-field">{labels.allergens}<input name="allergens" value={values.allergens} onChange={update} maxLength="250" /></label>
          <label className="form-field form-field-wide">{labels.storageNotes}<textarea name="storage_notes" value={values.storage_notes} onChange={update} rows="2" maxLength="400" /></label>
          <div className="form-field form-field-wide image-field">
            <span>{labels.image}</span>
            <label className="image-picker"><ImagePlus size={18} aria-hidden="true" />{labels.chooseImage}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { const file = event.target.files?.[0]; if (file) readImage(file) }} /></label>
            {imageError && <p className="form-error" role="alert">{imageError}</p>}
            {values.imageDataUrl && <div className="image-preview"><img src={values.imageDataUrl} alt={labels.imagePreview} /><button className="text-button" type="button" onClick={() => setValues((current) => ({ ...current, imageDataUrl: '' }))}>{copy.form.removeImage}</button></div>}
          </div>
          {saveError && <p className="form-error form-field-wide" role="alert">{labels.saveError}</p>}
          <div className="form-actions form-field-wide"><button className="button button-secondary" type="button" onClick={onClose}>{labels.cancel}</button><button className="button button-primary" type="submit">{labels.save}</button></div>
        </form>
      </section>
    </div>
  )
}

function FoodPrototype({ copy, language }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [savedOffers, setSavedOffers] = useState(getPreviewOffers)
  const [remoteFood, setRemoteFood] = useState(null)
  const [directoryFailed, setDirectoryFailed] = useState(false)
  const [editingOffer, setEditingOffer] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const sampleFoods = copy.samples.community.map((offer) => ({ ...offer, isSample: true }))
  const sampleDonorOffers = copy.samples.donor
  const foodOffers = isSupabaseConfigured ? remoteFood || [] : sampleFoods
  const visibleOffers = foodOffers.filter((offer) => {
    const query = search.trim().toLocaleLowerCase(language)
    const matchesQuery = !query || `${offer.title} ${offer.area}`.toLocaleLowerCase(language).includes(query)
    return matchesQuery && (category === 'all' || offer.category === category)
  })
  const workspaceOffers = [
    ...sampleDonorOffers.map((sample) => ({ ...sample, ...savedOffers.find((offer) => offer.id === sample.id) })),
    ...savedOffers.filter((offer) => !sampleIds.includes(offer.id))
  ]

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined
    let active = true
    listPublishedFood()
      .then((rows) => {
        if (!active) return
        setRemoteFood(rows.map((row) => ({
          ...row,
          charityName: row.charity_name,
          expiryDate: row.expiry_date,
          imageUrl: getFoodImageUrl(row.image_path),
        })))
      })
      .catch((error) => {
        console.error('Could not load published charity food:', formatFoodError(error), error)
        if (active) setDirectoryFailed(true)
      })
    return () => { active = false }
  }, [])

  function saveOffer(offer) {
    const nextOffers = [...savedOffers.filter((item) => item.id !== offer.id), offer]
    savePreviewOffers(nextOffers)
    setSavedOffers(nextOffers)
    setShowForm(false)
    setEditingOffer(null)
  }

  function cancelOffer(offer) {
    saveOffer({ ...offer, status: 'cancelled' })
  }

  return (
    <>
      <section className="directory-section" id="food-directory" aria-labelledby="directory-title" data-reveal>
        <div className="directory-heading"><div><p className="eyebrow eyebrow-green">{copy.directory.eyebrow}</p><h2 id="directory-title">{copy.directory.title}</h2><p>{copy.directory.description}</p></div></div>
        <div className="directory-toolbar">
          <label className="search-field"><span className="sr-only">{copy.directory.searchLabel}</span><Search size={17} aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={copy.directory.searchPlaceholder} /></label>
          <label className="category-field"><span>{copy.directory.categoryLabel}</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">{copy.directory.allCategories}</option>{Object.entries(copy.categories).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <span className="result-count">{visibleOffers.length} {copy.directory.results}</span>
        </div>
        {isSupabaseConfigured && remoteFood === null && !directoryFailed
          ? <div className="empty-state"><h3>{copy.data.loading}</h3></div>
          : directoryFailed
            ? <div className="empty-state"><h3>{copy.data.loadErrorTitle}</h3><p>{copy.data.loadError}</p></div>
            : visibleOffers.length
              ? <div className="food-grid">{visibleOffers.map((offer) => <FoodCard offer={offer} copy={copy} language={language} key={offer.id} />)}</div>
              : <div className="empty-state"><h3>{copy.directory.emptyTitle}</h3><p>{copy.directory.emptyDescription}</p></div>}
      </section>

      <section className="workspace-section" id="preview-workspace" aria-labelledby="workspace-title" data-reveal>
        <div className="workspace-heading"><div><p className="eyebrow eyebrow-green">{copy.workspace.eyebrow}</p><h2 id="workspace-title">{copy.workspace.title}</h2><p>{copy.workspace.description}</p></div><button className="button button-primary" type="button" onClick={() => { setEditingOffer(null); setShowForm(true) }}><Plus size={17} aria-hidden="true" />{copy.workspace.addOffer}</button></div>
        <p className="preview-note">{copy.workspace.previewNote}</p>
        <div className="workspace-list-heading"><h3>{copy.workspace.yourOffers}</h3><span>{workspaceOffers.length}</span></div>
        <div className="workspace-offers">
          {workspaceOffers.length ? workspaceOffers.map((offer) => <article className="workspace-offer" key={offer.id}>
            <div className={`workspace-offer-icon category-${offer.category}`}><Carrot size={21} aria-hidden="true" /></div>
            <div className="workspace-offer-main"><div className="workspace-offer-title"><h4>{offer.title}</h4><span className={`offer-status status-${offer.status}`}>{copy.workspace[offer.status] || copy.workspace.available}</span>{sampleIds.includes(offer.id) && <span className="demo-label">{copy.workspace.sample}</span>}</div><p>{offer.quantity} {copy.units[offer.unit]} · {copy.categories[offer.category]} · {offer.area}</p></div>
            <div className="workspace-offer-actions"><button className="text-button" type="button" onClick={() => { setEditingOffer(offer); setShowForm(true) }}><Pencil size={15} aria-hidden="true" />{copy.workspace.edit}</button>{offer.status === 'available' && <button className="text-button text-button-danger" type="button" onClick={() => cancelOffer(offer)}><X size={15} aria-hidden="true" />{copy.workspace.cancelOffer}</button>}</div>
          </article>) : <div className="empty-state"><h3>{copy.workspace.noOffers}</h3><p>{copy.workspace.noOffersDescription}</p></div>}
        </div>
      </section>
      {showForm && <OfferForm key={editingOffer?.id || 'new-offer'} copy={copy} offer={editingOffer} onClose={() => { setShowForm(false); setEditingOffer(null) }} onSave={saveOffer} />}
    </>
  )
}

export default FoodPrototype
