const previewStorageKey = 'surplusbridge-preview-offers'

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
