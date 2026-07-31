import React, { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { searchMovies, fetchPopular, fetchTopRated, fetchUpcoming, fetchNowPlaying, isUsingMockData } from '../services/tmdb.js'
import { mockMovies, getMockSearch } from '../data/mockMovies.js'
import MovieCard from '../components/MovieCard.jsx'

const filters = [
  { key: 'popular', label: 'filter_popular' },
  { key: 'top_rated', label: 'filter_top_rated' },
  { key: 'upcoming', label: 'filter_upcoming' },
  { key: 'now_playing', label: 'filter_now_playing' },
]

export default function Movies() {
  const { t } = useLang()
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const filter = searchParams.get('filter') || 'popular'

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchInput, setSearchInput] = useState(query)

  const loadMovies = useCallback(async () => {
    setLoading(true)
    let data

    if (query) {
      if (isUsingMockData) {
        data = getMockSearch(query)
      } else {
        data = await searchMovies(query)
        if (!data) data = getMockSearch(query)
      }
    } else {
      switch (filter) {
        case 'popular':
          data = isUsingMockData ? [...mockMovies].sort((a, b) => b.vote_count - a.vote_count) : await fetchPopular()
          break
        case 'top_rated':
          data = isUsingMockData ? [...mockMovies].sort((a, b) => b.vote_average - a.vote_average) : await fetchTopRated()
          break
        case 'upcoming':
          data = isUsingMockData ? mockMovies.slice(0, 6) : await fetchUpcoming()
          break
        case 'now_playing':
          data = isUsingMockData ? mockMovies.slice(2, 10) : await fetchNowPlaying()
          break
        default:
          data = isUsingMockData ? mockMovies : await fetchPopular()
      }
      if (!data) data = mockMovies
    }

    setMovies(data || [])
    setLoading(false)
  }, [query, filter])

  useEffect(() => {
    loadMovies()
  }, [loadMovies])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() })
    } else {
      setSearchParams({})
    }
  }

  const setFilter = (key) => {
    if (key === 'popular' && !query) {
      setSearchParams({})
    } else {
      setSearchParams({ filter: key })
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-gb-dark-900 mb-6">
          {t('movies_title')}
        </h1>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <div className="flex-1 relative">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gb-cream-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t('search_placeholder')}
              className="input-gb w-full pl-11 pr-4 py-3"
            />
          </div>
          <button type="submit" className="btn-primary px-6 py-3">
            {t('search_placeholder')}
          </button>
        </form>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSearchParams({})}
            className={`px-4 py-2 rounded-gb text-sm font-medium transition-all ${
              !query && !filter
                ? 'bg-gb-red-700 text-white shadow-gb'
                : 'bg-white text-gb-dark-500 border border-gb-cream-200 hover:border-gb-gold-300'
            }`}
          >
            {t('filter_all')}
          </button>
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-gb text-sm font-medium transition-all ${
                filter === f.key && !query
                  ? 'bg-gb-red-700 text-white shadow-gb'
                  : 'bg-white text-gb-dark-500 border border-gb-cream-200 hover:border-gb-gold-300'
              }`}
            >
              {t(f.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] bg-gb-cream-200 rounded-gb mb-3" />
              <div className="h-4 bg-gb-cream-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gb-cream-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gb-cream-200 flex items-center justify-center">
            <svg className="w-8 h-8 text-gb-cream-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"/>
            </svg>
          </div>
          <p className="text-gb-dark-400 text-lg">{t('no_results')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}
