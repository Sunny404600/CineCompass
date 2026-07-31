import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { mockCities, mockTheaters, getTheatersByCity } from '../data/mockTheaters.js'
import { mockMovies } from '../data/mockMovies.js'

export default function Theaters() {
  const { t, lang } = useLang()
  const [searchParams] = useSearchParams()
  const initialCity = searchParams.get('city') || 'all'
  const [selectedCity, setSelectedCity] = useState(initialCity)

  const theaters = getTheatersByCity(selectedCity === 'all' ? null : selectedCity)

  const getMovieById = (id) => mockMovies.find(m => m.id === id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-gb-dark-900 mb-2">
          {t('theaters_title')}
        </h1>
        <p className="text-gb-dark-400">{t('theaters_subtitle')}</p>
      </div>

      {/* City filter */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-medium text-gb-dark-600">{t('select_city')}:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCity('all')}
            className={`px-4 py-2 rounded-gb text-sm font-medium transition-all ${
              selectedCity === 'all'
                ? 'bg-gb-red-700 text-white shadow-gb'
                : 'bg-white text-gb-dark-500 border border-gb-cream-200 hover:border-gb-gold-300'
            }`}
          >
            {t('all_cities')}
          </button>
          {mockCities.map((city) => (
            <button
              key={city.id}
              onClick={() => setSelectedCity(city.id)}
              className={`px-4 py-2 rounded-gb text-sm font-medium transition-all ${
                selectedCity === city.id
                  ? 'bg-gb-red-700 text-white shadow-gb'
                  : 'bg-white text-gb-dark-500 border border-gb-cream-200 hover:border-gb-gold-300'
              }`}
            >
              <span className="mr-1">{city.emoji}</span>
              {city.name[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gb-cream-500 mb-6">
        {theaters.length} {t('theaters_found')}
      </p>

      {/* Theater cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {theaters.map((theater) => (
          <div key={theater.id} className="ticket-stub bg-white overflow-hidden card-gb">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-gb-dark-900 mb-1">
                    {lang === 'zh' && theater.nameZh ? theater.nameZh : theater.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-gb-gold-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span className="text-sm font-semibold text-gb-dark-700">{theater.rating}</span>
                    </div>
                    <span className="text-xs text-gb-cream-400">({theater.reviewCount.toLocaleString()} reviews)</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${theater.isOpen ? 'bg-gb-mint-100 text-gb-mint-700' : 'bg-gb-red-50 text-gb-red-600'}`}>
                      {theater.isOpen ? t('open_now') : t('closed')}
                    </span>
                  </div>
                </div>
                {theater.distance && (
                  <div className="text-right">
                    <span className="text-sm font-mono text-gb-dark-500">{theater.distance} {t('km')}</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2 text-sm text-gb-dark-500">
                  <svg className="w-4 h-4 text-gb-cream-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span>{lang === 'zh' && theater.addressZh ? theater.addressZh : theater.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gb-dark-500">
                  <svg className="w-4 h-4 text-gb-cream-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span>{theater.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gb-cream-400">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>{theater.openHours}</span>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {theater.amenities.map((amenity) => (
                  <span key={amenity} className="px-2 py-0.5 bg-gb-gold-50 text-gb-gold-700 rounded-gb text-xs font-medium">
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Halls */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gb-dark-700 mb-2">
                  {theater.halls.length} {t('halls')}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {theater.halls.map((hall) => (
                    <div key={hall.id} className="bg-gb-cream-50 border border-gb-cream-200 rounded-gb p-2 text-center">
                      <p className="text-xs font-semibold text-gb-dark-700">{hall.name}</p>
                      <p className="text-xs text-gb-cream-500">{hall.type}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Now Showing */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gb-dark-700 mb-2">{t('now_showing')}</p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {theater.nowShowing.map((movieId) => {
                    const movie = getMovieById(movieId)
                    if (!movie) return null
                    return (
                      <Link
                        key={movieId}
                        to={`/movie/${movieId}`}
                        className="flex-shrink-0 w-20"
                      >
                        <div className="aspect-[2/3] rounded-gb overflow-hidden mb-1">
                          <img
                            src={movie.poster_path?.startsWith('http') ? movie.poster_path : `https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                            alt={movie.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-xs text-gb-dark-600 truncate">{movie.title}</p>
                      </Link>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {theater.halls.map((hall) => (
                  <Link
                    key={hall.id}
                    to={`/theater/${theater.id}/hall/${hall.id}/seats`}
                    className="flex-1 text-center py-2.5 bg-gb-red-50 text-gb-red-700 rounded-gb text-sm font-medium hover:bg-gb-red-100 transition-colors"
                  >
                    {hall.name} {t('view_seats')}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
