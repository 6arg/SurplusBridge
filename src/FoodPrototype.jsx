import { useEffect, useState } from 'react'
import { Apple, CalendarDays, Carrot, CookingPot, Croissant, ImagePlus, MapPin, Pencil, Plus, Search, X } from 'lucide-react'
import {
  cancelDonation, confirmDonationReceipt, createDonation, createDonationRequest, deleteFoodImage,
  formatFoodError, getFoodImageUrl, getPreviewOffers, listDonationRequests, listOwnCharityFood, listRecipientRequests,
  listOwnDonations, listPublishedFood, listSourceDonations, respondToDonationRequest,
  savePreviewOffers, updateDonation, updateRecipientRequestStatus, uploadFoodImage, withdrawDonationRequest,
} from './lib/data.js'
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

function formatDateTimeInput(value) {
  if (!value) return ''
  const date = new Date(new Date(value).getTime() - new Date(value).getTimezoneOffset() * 60000)
  return date.toISOString().slice(0, 16)
}

function dataUrlToBlob(dataUrl) {
  const [header, encoded] = dataUrl.split(',')
  const mime = header.match(/data:(.*?);base64/)?.[1] || 'image/webp'
  const binary = atob(encoded)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return new Blob([bytes], { type: mime })
}

function FoodCard({ offer, copy, language, onRequest }) {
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
        {onRequest && <button className="button button-primary food-request-button" type="button" onClick={onRequest}>{copy.directory.requestFood}</button>}
      </div>
    </article>
  )
}

function OfferForm({ copy, offer, onClose, onSave }) {
  const [values, setValues] = useState(() => offer ? {
    ...emptyOffer,
    ...offer,
    pickup_start: formatDateTimeInput(offer.pickup_start),
    pickup_end: formatDateTimeInput(offer.pickup_end),
    imageUrl: offer.imageUrl || getFoodImageUrl(offer.image_path) || '',
    imageRemoved: false,
  } : { ...emptyOffer })
  const [imageError, setImageError] = useState('')
  const [saveError, setSaveError] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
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
        setValues((current) => ({ ...current, imageDataUrl: canvas.toDataURL('image/webp', 0.8), imageUrl: '', imageRemoved: false }))
      } else {
        const reader = new FileReader()
        reader.onload = () => setValues((current) => ({ ...current, imageDataUrl: reader.result, imageUrl: '', imageRemoved: false }))
        reader.onerror = () => setImageError(labels.imageProcessError)
        reader.readAsDataURL(file)
      }
    } catch {
      setImageError(labels.imageProcessError)
    }
  }

  async function submit(event) {
    event.preventDefault()
    setSaveError(false)
    setIsSaving(true)
    try {
      await onSave({ ...values, quantity: Number(values.quantity), id: offer?.id || crypto.randomUUID(), status: offer?.status || 'available' })
    } catch {
      setSaveError(true)
    } finally {
      setIsSaving(false)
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
            {(values.imageDataUrl || values.imageUrl) && <div className="image-preview"><img src={values.imageDataUrl || values.imageUrl} alt={labels.imagePreview} /><button className="text-button" type="button" onClick={() => setValues((current) => ({ ...current, imageDataUrl: '', imageUrl: '', imageRemoved: true }))}>{copy.form.removeImage}</button></div>}
          </div>
          {saveError && <p className="form-error form-field-wide" role="alert">{labels.saveError}</p>}
          <div className="form-actions form-field-wide"><button className="button button-secondary" type="button" onClick={onClose} disabled={isSaving}>{labels.cancel}</button><button className="button button-primary" type="submit" disabled={isSaving}>{isSaving ? copy.auth.working : labels.save}</button></div>
        </form>
      </section>
    </div>
  )
}

function RemoteWorkspace({ copy, language, authState, onFoodChanged }) {
  const profile = authState.profile || authState.user?.user_metadata || {}
  const role = profile.role
  const userId = authState.user.id
  const [workspace, setWorkspace] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [revision, setRevision] = useState(0)
  const [busyId, setBusyId] = useState('')
  const [workflowError, setWorkflowError] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingOffer, setEditingOffer] = useState(null)
  const text = copy.workspace

  useEffect(() => {
    if (!['donor', 'charity'].includes(role)) return undefined
    let active = true
    const loadWorkspace = async () => {
      try {
        const requestsPromise = listDonationRequests()
        if (role === 'donor') {
          const [donations, requests] = await Promise.all([listOwnDonations(), requestsPromise])
          if (active) setWorkspace({ donations, requests })
        } else {
          const [donations, requests, inventory, communityRequests] = await Promise.all([listSourceDonations(), requestsPromise, listOwnCharityFood(), listRecipientRequests()])
          if (active) setWorkspace({ donations, requests, inventory, communityRequests })
        }
      } catch (error) {
        console.error('Could not load the account workspace:', formatFoodError(error), error)
        if (active) setLoadFailed(true)
      }
    }
    void loadWorkspace()
    return () => { active = false }
  }, [revision, role, userId])

  async function runAction(id, action) {
    setBusyId(id)
    setWorkflowError(false)
    try {
      await action()
      setRevision((value) => value + 1)
      onFoodChanged()
    } catch (error) {
      console.error('Could not update the food workflow:', formatFoodError(error), error)
      setWorkflowError(true)
    } finally {
      setBusyId('')
    }
  }

  async function saveRemoteOffer(offer) {
    let uploadedPath = null
    const previousPath = editingOffer?.image_path || null
    let imagePath = previousPath
    try {
      if (offer.imageDataUrl) {
        uploadedPath = await uploadFoodImage(userId, dataUrlToBlob(offer.imageDataUrl))
        imagePath = uploadedPath
      } else if (offer.imageRemoved) {
        imagePath = null
      }

      if (editingOffer) await updateDonation(editingOffer.id, offer, imagePath)
      else await createDonation({ donorId: userId, donorName: profile.org_name || '', offer, imagePath })

      if (uploadedPath) uploadedPath = null
      if (previousPath && previousPath !== imagePath) {
        try { await deleteFoodImage(previousPath) } catch (error) { console.warn('Could not remove the replaced food image:', error) }
      }
      setShowForm(false)
      setEditingOffer(null)
      setRevision((value) => value + 1)
      onFoodChanged()
    } catch (error) {
      if (uploadedPath) {
        try { await deleteFoodImage(uploadedPath) } catch (cleanupError) { console.warn('Could not remove the orphaned food image:', cleanupError) }
      }
      throw error
    }
  }

  const sectionTitle = role === 'donor' ? text.donorWorkspace : text.charityWorkspace
  if (!['donor', 'charity'].includes(role)) {
    return <section className="workspace-section" id="preview-workspace"><div className="empty-state"><p>{text.profileMissing}</p></div></section>
  }

  const donations = workspace?.donations || []
  const requests = workspace?.requests || []
  const inventory = (workspace?.inventory || []).map((item) => ({
    ...item,
    charityName: item.charity_name,
    expiryDate: item.expiry_date,
    imageUrl: getFoodImageUrl(item.image_path),
  }))
  const communityRequests = workspace?.communityRequests || []

  return (
    <>
      <section className="workspace-section remote-workspace" id="preview-workspace" aria-labelledby="remote-workspace-title">
        <div className="workspace-heading"><div><p className="eyebrow eyebrow-green">{text.eyebrow}</p><h2 id="remote-workspace-title">{sectionTitle}</h2><p>{profile.org_name || text.description}</p></div>{role === 'donor' && <button className="button button-primary" type="button" onClick={() => { setEditingOffer(null); setShowForm(true) }}><Plus size={17} aria-hidden="true" />{text.addOffer}</button>}</div>
        {workflowError && <p className="workflow-error" role="alert">{text.workflowError}</p>}
        {loadFailed && <div className="empty-state"><h3>{copy.data.loadErrorTitle}</h3><p>{copy.data.loadError}</p></div>}
        {!workspace && !loadFailed && <div className="empty-state"><p>{copy.data.loading}</p></div>}

        {workspace && role === 'donor' && <>
          <div className="workspace-list-heading"><h3>{text.yourOffers}</h3><span>{donations.length}</span></div>
          <div className="workspace-offers">
            {donations.length ? donations.map((offer) => <article className="workspace-offer" key={offer.id}>
              <div className={`workspace-offer-icon category-${offer.category}`}><Carrot size={21} aria-hidden="true" /></div>
              <div className="workspace-offer-main"><div className="workspace-offer-title"><h4>{offer.title}</h4><span className={`offer-status status-${offer.status}`}>{text[offer.status] || offer.status}</span></div><p>{offer.quantity} {copy.units[offer.unit]} · {copy.categories[offer.category]} · {offer.area}</p></div>
              <div className="workspace-offer-actions">{offer.status === 'available' && <><button className="text-button" type="button" onClick={() => { setEditingOffer({ ...offer, pickup_address: offer.pickup_location, imageUrl: getFoodImageUrl(offer.image_path) }); setShowForm(true) }}><Pencil size={15} aria-hidden="true" />{text.edit}</button><button className="text-button text-button-danger" type="button" disabled={busyId === offer.id} onClick={() => runAction(offer.id, () => cancelDonation(offer.id))}><X size={15} aria-hidden="true" />{text.cancelOffer}</button></>}</div>
            </article>) : <div className="empty-state"><h3>{text.noOffers}</h3><p>{text.noOffersDescription}</p></div>}
          </div>
          <div className="workspace-list-heading workflow-list-heading"><h3>{text.pickupRequests}</h3><span>{requests.length}</span></div>
          <div className="workspace-offers">
            {requests.length ? requests.map((request) => <article className="workflow-request" key={request.id}>
              <div className="workflow-request-main"><div className="workspace-offer-title"><h4>{request.donations?.title || request.donation_id}</h4><span className={`offer-status status-${request.status}`}>{text[request.status]}</span></div><p>{text.requester}: {request.charity_name}</p></div>
              {request.status === 'pending' && <div className="workspace-offer-actions"><button className="text-button" type="button" disabled={busyId === request.id} onClick={() => runAction(request.id, () => respondToDonationRequest(request.id, 'accepted'))}>{text.acceptRequest}</button><button className="text-button text-button-danger" type="button" disabled={busyId === request.id} onClick={() => runAction(request.id, () => respondToDonationRequest(request.id, 'declined'))}>{text.declineRequest}</button></div>}
            </article>) : <div className="empty-state"><p>{text.noPickupRequests}</p></div>}
          </div>
        </>}

        {workspace && role === 'charity' && <>
          <div className="workspace-list-heading"><h3>{text.sourceOffers}</h3><span>{donations.length}</span></div>
          <div className="workspace-offers">
            {donations.length ? donations.map((offer) => {
              const request = requests.find((item) => item.donation_id === offer.id)
              return <article className="source-offer" key={offer.id}>
                <div className="source-offer-info"><div className="workspace-offer-title"><h4>{offer.title}</h4><span className="offer-status">{text.available}</span></div><p>{offer.donor_name} · {offer.quantity} {copy.units[offer.unit]} · {copy.categories[offer.category]}</p><p>{text.pickupLocation}: {offer.pickup_location} · {offer.area}</p><p>{text.pickupWindow}: {new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(offer.pickup_start))} – {new Intl.DateTimeFormat(language, { timeStyle: 'short' }).format(new Date(offer.pickup_end))}</p></div>
                <div className="source-offer-action">
                  {!request && <button className="button button-secondary" type="button" disabled={busyId === offer.id} onClick={() => runAction(offer.id, () => createDonationRequest({ donationId: offer.id, charityId: userId, charityName: profile.org_name || '' }))}>{text.requestPickup}</button>}
                  {request?.status === 'pending' && <><span className="offer-status status-pending">{text.pending}</span><button className="text-button text-button-danger" type="button" disabled={busyId === request.id} onClick={() => runAction(request.id, () => withdrawDonationRequest(request.id))}>{text.withdrawRequest}</button></>}
                  {request?.status === 'accepted' && <ReceiptForm offer={offer} copy={copy} busy={busyId === request.id} onSubmit={(quantity) => runAction(request.id, () => confirmDonationReceipt(request.id, quantity))} />}
                  {request?.status === 'declined' && <span className="offer-status status-declined">{text.declined}</span>}
                </div>
              </article>
            }) : <div className="empty-state"><p>{text.noSourceOffers}</p></div>}
          </div>
          <div className="workspace-list-heading workflow-list-heading"><h3>{text.pickupRequests}</h3><span>{requests.length}</span></div>
          <div className="workspace-offers">{requests.length ? requests.map((request) => <article className="workflow-request" key={request.id}>
            <div className="workflow-request-main"><div className="workspace-offer-title"><h4>{request.donations?.title || request.donation_id}</h4><span className={`offer-status status-${request.status}`}>{text[request.status]}</span></div><p>{text.pickupLocation}: {request.donations?.pickup_location || ''}</p></div>
            {request.status === 'accepted' && request.donations?.status === 'coordinating' && <ReceiptForm offer={request.donations} copy={copy} busy={busyId === request.id} onSubmit={(quantity) => runAction(request.id, () => confirmDonationReceipt(request.id, quantity))} />}
            {request.status === 'accepted' && request.donations?.status === 'received' && <span className="offer-status status-accepted">{text.receiptComplete}</span>}
          </article>) : <div className="empty-state"><p>{text.noPickupRequests}</p></div>}</div>
          <div className="workspace-list-heading workflow-list-heading"><h3>{text.inventory}</h3><span>{inventory.length}</span></div>
          {inventory.length ? <div className="food-grid inventory-grid">{inventory.map((offer) => <div key={offer.id}><FoodCard offer={offer} copy={copy} language={language} /><span className={`offer-status status-${offer.status}`}>{text[offer.status] || text.available}</span></div>)}</div> : <div className="empty-state"><p>{text.noInventory}</p></div>}
          <div className="workspace-list-heading workflow-list-heading"><h3>{text.recipientRequests}</h3><span>{communityRequests.length}</span></div>
          <div className="workspace-offers">{communityRequests.length ? communityRequests.map((request) => <article className="workflow-request" key={request.id}>
            <div className="workflow-request-main"><div className="workspace-offer-title"><h4>{request.charity_food?.title || request.charity_food_id}</h4><span className={`offer-status status-${request.status}`}>{text[request.status]}</span></div><p>{text.contactPhone}: <a href={`tel:${request.phone}`}>{request.phone}</a></p><p>{text.requestArea}: {request.area}</p></div>
            <div className="workspace-offer-actions">{request.status === 'pending' && <><button className="text-button" type="button" disabled={busyId === request.id} onClick={() => runAction(request.id, () => updateRecipientRequestStatus(request.id, 'accepted'))}>{text.acceptRequest}</button><button className="text-button text-button-danger" type="button" disabled={busyId === request.id} onClick={() => runAction(request.id, () => updateRecipientRequestStatus(request.id, 'declined'))}>{text.declineRequest}</button></>}{request.status === 'accepted' && <button className="text-button" type="button" disabled={busyId === request.id} onClick={() => runAction(request.id, () => updateRecipientRequestStatus(request.id, 'fulfilled'))}>{text.markFulfilled}</button>}</div>
          </article>) : <div className="empty-state"><p>{text.noRecipientRequests}</p></div>}</div>
        </>}
      </section>
      {showForm && <OfferForm key={editingOffer?.id || 'remote-new-offer'} copy={copy} offer={editingOffer} onClose={() => { setShowForm(false); setEditingOffer(null) }} onSave={saveRemoteOffer} />}
    </>
  )
}

function ReceiptForm({ offer, copy, busy, onSubmit }) {
  const [quantity, setQuantity] = useState(String(offer.quantity))
  function submit(event) {
    event.preventDefault()
    onSubmit(Number(quantity))
  }
  return <form className="receipt-form" onSubmit={submit}>
    <span className="offer-status status-accepted">{copy.workspace.accepted}</span>
    <label>{copy.workspace.receivedQuantity}<input type="number" min="0.1" max={offer.quantity} step="any" value={quantity} onChange={(event) => setQuantity(event.target.value)} required /></label>
    <button className="button button-primary" type="submit" disabled={busy}>{copy.workspace.confirmReceipt}</button>
  </form>
}

function RecipientRequestDialog({ offer, copy, onClose }) {
  const [phone, setPhone] = useState('')
  const [area, setArea] = useState('')
  const [notice, setNotice] = useState('')
  const [hasError, setHasError] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setHasError(false)
    setIsSubmitting(true)
    try {
      const result = await createRecipientRequest({ charityFoodId: offer.id, charityId: offer.charity_id, phone, area })
      setNotice(result?.localPreview ? copy.directory.previewRequestNotice : copy.directory.requestSent)
    } catch (error) {
      console.error('Could not submit a community request:', formatFoodError(error), error)
      setHasError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return <div className="form-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="offer-dialog recipient-dialog" role="dialog" aria-modal="true" aria-labelledby="recipient-dialog-title">
      <div className="dialog-heading"><div><p className="eyebrow eyebrow-green">{copy.directory.noAccount}</p><h2 id="recipient-dialog-title">{copy.directory.requestTitle}</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label={copy.form.cancel}><X size={19} aria-hidden="true" /></button></div>
      <p className="recipient-intro">{copy.directory.requestIntro}<strong>{offer.title}</strong></p>
      {notice ? <div className="recipient-success" role="status"><p>{notice}</p><button className="button button-primary" type="button" onClick={onClose}>{copy.form.cancel}</button></div> : <form className="offer-form auth-form" onSubmit={submit}>
        <label className="form-field form-field-wide">{copy.directory.phone}<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required minLength="3" maxLength="40" autoComplete="tel" /></label>
        <label className="form-field form-field-wide">{copy.directory.requestArea}<input value={area} onChange={(event) => setArea(event.target.value)} required minLength="2" maxLength="160" autoComplete="address-level2" /></label>
        {hasError && <p className="form-error" role="alert">{copy.directory.requestError}</p>}
        <button className="button button-primary form-field-wide" type="submit" disabled={isSubmitting}>{isSubmitting ? copy.auth.working : copy.directory.sendRequest}</button>
      </form>}
    </section>
  </div>
}

function FoodPrototype({ copy, language, authState }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [savedOffers, setSavedOffers] = useState(getPreviewOffers)
  const [remoteFood, setRemoteFood] = useState(null)
  const [directoryFailed, setDirectoryFailed] = useState(false)
  const [editingOffer, setEditingOffer] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [refreshDirectory, setRefreshDirectory] = useState(0)
  const [recipientOffer, setRecipientOffer] = useState(null)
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
  }, [refreshDirectory])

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
              ? <div className="food-grid">{visibleOffers.map((offer) => <FoodCard offer={offer} copy={copy} language={language} key={offer.id} onRequest={() => setRecipientOffer(offer)} />)}</div>
              : <div className="empty-state"><h3>{copy.directory.emptyTitle}</h3><p>{copy.directory.emptyDescription}</p></div>}
      </section>

      {isSupabaseConfigured && authState.user
        ? <RemoteWorkspace copy={copy} language={language} authState={authState} onFoodChanged={() => setRefreshDirectory((value) => value + 1)} />
        : <section className="workspace-section" id="preview-workspace" aria-labelledby="workspace-title" data-reveal>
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
      </section>}
      {(!isSupabaseConfigured || !authState.user) && showForm && <OfferForm key={editingOffer?.id || 'new-offer'} copy={copy} offer={editingOffer} onClose={() => { setShowForm(false); setEditingOffer(null) }} onSave={saveOffer} />}
      {recipientOffer && <RecipientRequestDialog offer={recipientOffer} copy={copy} onClose={() => setRecipientOffer(null)} />}
    </>
  )
}

export default FoodPrototype
