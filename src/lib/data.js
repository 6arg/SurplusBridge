import { supabase } from './supabase.js'

const previewStorageKey = 'surplusbridge-preview-offers'

function requireSupabase() {
  if (!supabase) throw new Error('Supabase is not configured. Local preview data is being used.')
  return supabase
}

async function unwrap(query) {
  const { data, error } = await query
  if (error) throw error
  return data
}

export function formatFoodError(error) {
  if (error?.code === '42501') return 'The current account does not have permission to do that.'
  if (error?.code?.startsWith('PGRST') || error?.code === '42P01') return 'The Supabase schema is missing or out of date. Run supabase/schema.sql.'
  return error?.message || 'The food data could not be loaded. Please try again.'
}

export async function listPublishedFood() {
  const client = requireSupabase()
  const today = new Date().toISOString().slice(0, 10)
  return unwrap(client.from('charity_food')
    .select('id, charity_id, charity_name, title, description, category, quantity, unit, area, expiry_date, allergens, storage_notes, image_path, status, created_at')
    .eq('status', 'available')
    .gte('expiry_date', today)
    .order('created_at', { ascending: false }))
}

export async function listOwnDonations() {
  const client = requireSupabase()
  return unwrap(client.from('donations').select('*').order('created_at', { ascending: false }))
}

export async function listSourceDonations() {
  const client = requireSupabase()
  const today = new Date().toISOString().slice(0, 10)
  return unwrap(client.from('donations').select('*')
    .eq('status', 'available')
    .gte('expiry_date', today)
    .order('created_at', { ascending: false }))
}

export async function listDonationRequests() {
  const client = requireSupabase()
  return unwrap(client.from('donation_requests')
    .select('id, donation_id, charity_id, charity_name, status, created_at, donations!inner(title, donor_id, status, quantity, unit, image_path, pickup_location, pickup_start, pickup_end, area, category, expiry_date, donor_name)')
    .order('created_at', { ascending: false }))
}

export async function createDonationRequest({ donationId, charityId, charityName }) {
  const client = requireSupabase()
  return unwrap(client.from('donation_requests')
    .insert({ donation_id: donationId, charity_id: charityId, charity_name: charityName })
    .select('id, donation_id, charity_id, charity_name, status, created_at')
    .single())
}

export async function withdrawDonationRequest(requestId) {
  const client = requireSupabase()
  return unwrap(client.from('donation_requests').delete().eq('id', requestId))
}

export async function respondToDonationRequest(requestId, response) {
  const client = requireSupabase()
  return unwrap(client.rpc('respond_to_donation_request', { p_request_id: requestId, p_response: response }))
}

export async function confirmDonationReceipt(requestId, quantity) {
  const client = requireSupabase()
  return unwrap(client.rpc('confirm_donation_receipt', { p_request_id: requestId, p_quantity: quantity }))
}

export async function listOwnCharityFood() {
  const client = requireSupabase()
  return unwrap(client.from('charity_food').select('*').order('created_at', { ascending: false }))
}

export async function updateCharityFoodStatus(foodId, status) {
  const client = requireSupabase()
  return unwrap(client.rpc('update_charity_food_status', { p_food_id: foodId, p_status: status }))
}

export async function listRecipientRequests() {
  const client = requireSupabase()
  return unwrap(client.from('recipient_requests')
    .select('id, charity_food_id, charity_id, phone, area, status, created_at, charity_food!inner(title, quantity, unit, image_path)')
    .order('created_at', { ascending: false }))
}

export async function createRecipientRequest({ charityFoodId, charityId, phone, area }) {
  if (!supabase) return { localPreview: true }
  const client = requireSupabase()
  return unwrap(client.from('recipient_requests')
    .insert({ charity_food_id: charityFoodId, charity_id: charityId, phone, area }))
}

export async function updateRecipientRequestStatus(requestId, status) {
  const client = requireSupabase()
  return unwrap(client.rpc('update_recipient_request_status', { p_request_id: requestId, p_status: status }))
}

export async function createDonation({ donorId, donorName, offer, imagePath }) {
  const client = requireSupabase()
  return unwrap(client.from('donations').insert({
    donor_id: donorId,
    donor_name: donorName,
    title: offer.title,
    description: offer.description,
    category: offer.category,
    quantity: Number(offer.quantity),
    unit: offer.unit,
    area: offer.area,
    pickup_location: offer.pickup_address ?? offer.pickup_location,
    pickup_start: new Date(offer.pickup_start).toISOString(),
    pickup_end: new Date(offer.pickup_end).toISOString(),
    expiry_date: offer.expiry_date,
    allergens: offer.allergens || '',
    storage_notes: offer.storage_notes || '',
    image_path: imagePath || null,
  }).select('*').single())
}

export async function updateDonation(donationId, offer, imagePath) {
  const client = requireSupabase()
  return unwrap(client.from('donations').update({
    title: offer.title,
    description: offer.description,
    category: offer.category,
    quantity: Number(offer.quantity),
    unit: offer.unit,
    area: offer.area,
    pickup_location: offer.pickup_address ?? offer.pickup_location,
    pickup_start: new Date(offer.pickup_start).toISOString(),
    pickup_end: new Date(offer.pickup_end).toISOString(),
    expiry_date: offer.expiry_date,
    allergens: offer.allergens || '',
    storage_notes: offer.storage_notes || '',
    image_path: imagePath === undefined ? offer.image_path ?? null : imagePath,
  }).eq('id', donationId).select('*').single())
}

export async function cancelDonation(donationId) {
  const client = requireSupabase()
  return unwrap(client.from('donations').update({ status: 'cancelled' }).eq('id', donationId).eq('status', 'available').select('id, status').single())
}

export async function uploadFoodImage(userId, file) {
  const client = requireSupabase()
  const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg'
  const imagePath = `${userId}/${crypto.randomUUID()}.${extension}`
  await unwrap(client.storage.from('food-images').upload(imagePath, file, { contentType: file.type, upsert: false }))
  return imagePath
}

export async function deleteFoodImage(imagePath) {
  if (!imagePath) return
  const client = requireSupabase()
  await unwrap(client.storage.from('food-images').remove([imagePath]))
}

export function getFoodImageUrl(imagePath) {
  if (!imagePath || !supabase) return null
  return supabase.storage.from('food-images').getPublicUrl(imagePath).data.publicUrl
}

export function getPreviewOffers() {
  try {
    const storedOffers = window.localStorage.getItem(previewStorageKey)
    return storedOffers ? JSON.parse(storedOffers) : []
  } catch {
    return []
  }
}

export function savePreviewOffers(offers) {
  window.localStorage.setItem(previewStorageKey, JSON.stringify(offers))
}
