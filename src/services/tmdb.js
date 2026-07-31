// TMDB API Service
// If no API key is configured, falls back to mock data automatically.

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || ''
const TMDB_BASE = 'https://api.themoviedb.org/3'
const TMDB_IMG_BASE = 'https://image.tmdb.org/t/p'

export const isUsingMockData = !TMDB_API_KEY

export function getPosterUrl(path, size = 'w500') {
  if (!path) return null
  return `${TMDB_IMG_BASE}/${size}${path}`
}

export function getBackdropUrl(path, size = 'w1280') {
  if (!path) return null
  return `${TMDB_IMG_BASE}/${size}${path}`
}

export function getProfileUrl(path, size = 'w185') {
  if (!path) return null
  return `${TMDB_IMG_BASE}/${size}${path}`
}

async function tmdbFetch(endpoint, params = {}) {
  if (!TMDB_API_KEY) return null
  const url = new URL(`${TMDB_BASE}${endpoint}`)
  url.searchParams.set('api_key', TMDB_API_KEY)
  url.searchParams.set('language', 'en-US')
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v)
  })
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function fetchTrending(page = 1) {
  const data = await tmdbFetch('/trending/movie/week', { page })
  return data ? data.results : null
}

export async function fetchPopular(page = 1) {
  const data = await tmdbFetch('/movie/popular', { page })
  return data ? data.results : null
}

export async function fetchTopRated(page = 1) {
  const data = await tmdbFetch('/movie/top_rated', { page })
  return data ? data.results : null
}

export async function fetchUpcoming(page = 1) {
  const data = await tmdbFetch('/movie/upcoming', { page })
  return data ? data.results : null
}

export async function fetchNowPlaying(page = 1) {
  const data = await tmdbFetch('/movie/now_playing', { page })
  return data ? data.results : null
}

export async function searchMovies(query, page = 1) {
  if (!query) return null
  const data = await tmdbFetch('/search/movie', { query, page, include_adult: false })
  return data ? data.results : null
}

export async function fetchMovieDetail(id) {
  const data = await tmdbFetch(`/movie/${id}`, {
    append_to_response: 'credits,videos,images,similar',
  })
  return data
}

export async function fetchByGenre(genreId, page = 1) {
  const data = await tmdbFetch('/discover/movie', {
    with_genres: genreId,
    sort_by: 'popularity.desc',
    page,
  })
  return data ? data.results : null
}

export async function fetchGenres() {
  const data = await tmdbFetch('/genre/movie/list')
  return data ? data.genres : null
}
