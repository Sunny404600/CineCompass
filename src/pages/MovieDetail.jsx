import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { fetchMovieDetail, getBackdropUrl, getPosterUrl, getProfileUrl, isUsingMockData } from '../services/tmdb.js'
import { getMockMovieDetail } from '../data/mockMovies.js'

export default function MovieDetail() {
  const { id } = useParams()
  const { t, lang } = useLang()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadMovie() {
      setLoading(true)
      setError(null)
      let data
      if (isUsingMockData) {
        data = getMockMovieDetail(id)
      } else {
        data = await fetchMovieDetail(id)
        if (!data) data = getMockMovieDetail(id)
      }
      if (!data) {
        setError(t('not_found'))
      } else {
        setMovie(data)
      }
      setLoading(false)
    }
    loadMovie()
  }, [id, t])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
        <div className="animate-pulse">
          <div className="h-8 bg-gb-cream-200 rounded w-1/3 mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="aspect-[2/3] bg-gb-cream-200 rounded-gb-lg" />
            <div className="md:col-span-2 space-y-4">
              <div className="h-6 bg-gb-cream-200 rounded w-3/4" />
              <div className="h-4 bg-gb-cream-200 rounded w-full" />
              <div className="h-4 bg-gb-cream-200 rounded w-5/6" />
              <div className="h-4 bg-gb-cream-200 rounded w-4/5" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-gb-dark-900 mb-4">{error || t('not_found')}</h2>
        <Link to="/movies" className="btn-primary inline-flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          {t('back_to_movies')}
        </Link>
      </div>
    )
  }

  const backdrop = movie.backdrop_path
    ? (movie.backdrop_path.startsWith('http') ? movie.backdrop_path : getBackdropUrl(movie.backdrop_path))
    : null
  const poster = movie.poster_path
    ? (movie.poster_path.startsWith('http') ? movie.poster_path : getPosterUrl(movie.poster_path))
    : null

  const cast = movie.credits?.cast?.slice(0, 6) || []
  const crew = movie.credits?.crew?.filter(c => c.job === 'Director' || c.job === 'Writer').slice(0, 4) || []
  const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube')
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : ''
  const runtime = movie.runtime ? `${movie.runtime} ${t('min')}` : ''
  const genres = lang === 'zh' && movie.genres_zh
    ? movie.genres_zh.map(g => g.name).join(' / ')
    : movie.genres?.map(g => g.name).join(', ') || ''
  const budget = movie.budget ? `$${(movie.budget / 1e6).toFixed(0)}M` : null
  const revenue = movie.revenue ? `$${(movie.revenue / 1e6).toFixed(0)}M` : null

  return (
    <div className="animate-fade-in">
      {/* Backdrop */}
      {backdrop && (
        <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
          <img
            src={backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gb-cream-100 via-gb-cream-100/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 80V40C120 60 240 20 360 40C480 60 600 20 720 40C840 60 960 20 1080 40C1200 60 1320 20 1440 40V80H0Z" fill="#f5ebe0"/>
            </svg>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 sm:-mt-40 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Poster */}
          <div className="md:col-span-1">
            <div className="ticket-stub overflow-hidden shadow-gb-xl max-w-xs mx-auto md:mx-0">
              <img
                src={poster || 'https://placehold.co/300x450/ede0cc/735b43?text=No+Poster'}
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover"
              />
              {/* Ticket bottom info */}
              <div className="p-3 bg-gradient-to-r from-gb-cream-50 to-white">
                <div className="ticket-dash mb-2" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gb-cream-500">{year}</span>
                  <span className="text-xs font-mono text-gb-gold-600 font-semibold">{runtime}</span>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="mt-4 space-y-2 max-w-xs mx-auto md:mx-0">
              {trailer && (
                <a
                  href={lang === 'zh'
                    ? `https://search.bilibili.com/all?keyword=${encodeURIComponent((movie.title_zh || movie.title) + ' 预告片')}`
                    : `https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  {lang === 'zh' ? t('watch_trailer_bilibili') : t('watch_trailer')}
                </a>
              )}
              <Link
                to="/theaters"
                className="w-full flex items-center justify-center gap-2 bg-white border border-gb-cream-200 text-gb-dark-600 px-4 py-2.5 rounded-gb text-sm font-medium hover:border-gb-gold-300 hover:bg-gb-gold-50 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                {t('hero_theater_btn')}
              </Link>
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-2">
            <Link to="/movies" className="inline-flex items-center gap-1 text-sm text-gb-dark-400 hover:text-gb-red-700 transition-colors mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
              </svg>
              {t('back_to_movies')}
            </Link>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gb-dark-900 mb-2">
              {lang === 'zh' && movie.title_zh ? movie.title_zh : movie.title}
            </h1>
            {movie.original_title !== movie.title && (
              <p className="text-gb-cream-500 mb-4">{movie.original_title}</p>
            )}
            {movie.tagline && (
              <p className="font-display italic text-lg text-gb-red-700 mb-4">"{lang === 'zh' && movie.tagline_zh ? movie.tagline_zh : movie.tagline}"</p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {movie.vote_average > 0 && (
                <div className="flex items-center gap-1.5 bg-gb-gold-50 px-3 py-1.5 rounded-gb">
                  <svg className="w-4 h-4 text-gb-gold-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="text-sm font-semibold text-gb-gold-700">{movie.vote_average.toFixed(1)}</span>
                  <span className="text-xs text-gb-gold-500">/10</span>
                </div>
              )}
              {year && (
                <span className="text-sm text-gb-dark-500 bg-gb-cream-200 px-3 py-1.5 rounded-gb">{year}</span>
              )}
              {runtime && (
                <span className="text-sm text-gb-dark-500 bg-gb-cream-200 px-3 py-1.5 rounded-gb">{runtime}</span>
              )}
              {genres && (
                <span className="text-sm text-gb-dark-500 bg-gb-cream-200 px-3 py-1.5 rounded-gb">{genres}</span>
              )}
            </div>

            {/* Overview */}
            <div className="mb-8">
              <h3 className="font-display text-lg font-semibold text-gb-dark-900 mb-2">{t('overview')}</h3>
              <p className="text-gb-dark-500 leading-relaxed">
                {lang === 'zh' && movie.overview_zh ? movie.overview_zh : (movie.overview || t('no_overview'))}
              </p>
            </div>

            {/* Cast */}
            {cast.length > 0 && (
              <div className="mb-8">
                <h3 className="font-display text-lg font-semibold text-gb-dark-900 mb-4">{t('cast')}</h3>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {cast.map((person) => (
                    <div key={person.id} className="flex-shrink-0 w-24 text-center">
                      <div className="w-24 h-24 rounded-gb-lg overflow-hidden mb-2 bg-gb-cream-200">
                        {person.profile_path ? (
                          <img
                            src={person.profile_path.startsWith('http') ? person.profile_path : getProfileUrl(person.profile_path)}
                            alt={person.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gb-cream-400">
                            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-xs font-medium text-gb-dark-700 truncate">{person.name}</p>
                      <p className="text-xs text-gb-cream-500 truncate">{person.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Crew */}
            {crew.length > 0 && (
              <div className="mb-8">
                <h3 className="font-display text-lg font-semibold text-gb-dark-900 mb-3">{t('director')}</h3>
                <div className="flex flex-wrap gap-2">
                  {crew.map((person) => (
                    <span key={person.id} className="px-3 py-1.5 bg-gb-red-50 text-gb-red-700 rounded-gb text-sm">
                      {person.name} — {person.job}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {budget && (
                <div className="bg-white border border-gb-cream-200 rounded-gb-lg p-4 text-center">
                  <p className="text-xs text-gb-cream-500 mb-1">{t('budget')}</p>
                  <p className="font-mono text-sm font-semibold text-gb-dark-800">{budget}</p>
                </div>
              )}
              {revenue && (
                <div className="bg-white border border-gb-cream-200 rounded-gb-lg p-4 text-center">
                  <p className="text-xs text-gb-cream-500 mb-1">{t('revenue')}</p>
                  <p className="font-mono text-sm font-semibold text-gb-dark-800">{revenue}</p>
                </div>
              )}
              {movie.status && (
                <div className="bg-white border border-gb-cream-200 rounded-gb-lg p-4 text-center">
                  <p className="text-xs text-gb-cream-500 mb-1">{t('status')}</p>
                  <p className="font-mono text-sm font-semibold text-gb-dark-800">{movie.status}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
