const API_BASE_URL = window.location.origin + '/api'

async function fetchPodcasts() {
  try {
    const response = await fetch(`${API_BASE_URL}/podcasts?limit=10&sort=-createdAt`)
    if (!response.ok) {
      console.error('Failed to fetch podcasts:', response.statusText)
      return []
    }
    const data = await response.json()
    return data.docs || []
  } catch (error) {
    console.error('Error fetching podcasts:', error)
    return []
  }
}

function getImageUrl(imageData) {
  if (!imageData) return null
  
  if (typeof imageData === 'string') {
    return imageData.startsWith('http') ? imageData : `${window.location.origin}/${imageData}`
  }
  
  if (imageData.sizes && imageData.sizes.card) {
    return `${window.location.origin}${imageData.sizes.card.url}`
  }
  
  if (imageData.url) {
    return `${window.location.origin}${imageData.url}`
  }
  
  return null
}

async function populatePodcastsFromCMS() {
  const podcasts = await fetchPodcasts()
  
  if (podcasts.length === 0) {
    console.log('No podcasts found in CMS, using fallback data')
    return null
  }

  const transformedPodcasts = podcasts.map((podcast, index) => ({
    number: String(podcasts.length - index),
    title: podcast.title,
    guest: podcast.guest || 'Guest',
    description: podcast.description,
    duration: podcast.duration || '45 min',
    image: getImageUrl(podcast.image) || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=800&fit=crop',
    links: podcast.links || {}
  }))

  return transformedPodcasts
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { fetchPodcasts, populatePodcastsFromCMS, getImageUrl }
}
