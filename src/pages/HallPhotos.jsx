import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { getTheaterById, getHallById, getHallPhotos } from '../data/mockTheaters.js'

export default function HallPhotos() {
  const { theaterId, hallId } = useParams()
  const { t, lang } = useLang()
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const theater = getTheaterById(theaterId)
  const hall = getHallById(theaterId, hallId)
  const photos = hall ? getHallPhotos(parseInt(theaterId), hallId) : []

  if (!theater || !hall) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-gb-dark-900 mb-4">{t('not_found')}</h2>
        <Link to="/theaters" className="btn-primary inline-flex items-center gap-2">
          {t('nav_theaters')}
        </Link>
      </div>
    )
  }

  const openLightbox = (index) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prevPhoto = () => setLightboxIndex(prev => prev > 0 ? prev - 1 : photos.length - 1)
  const nextPhoto = () => setLightboxIndex(prev => prev < photos.length - 1 ? prev + 1 : 0)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gb-cream-500 mb-6">
        <Link to="/theaters" className="hover:text-gb-red-700 transition-colors">{t('nav_theaters')}</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
        </svg>
        <span className="text-gb-dark-500">{lang === 'zh' && theater.nameZh ? theater.nameZh : theater.name}</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
        </svg>
        <span className="text-gb-dark-500">{hall.name}</span>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-gb-dark-900 mb-2">
          {t('hall_photos_title')}
        </h1>
        <p className="text-gb-dark-400">{t('hall_photos_subtitle')}</p>
      </div>

      {/* Hall Info Bar */}
      <div className="bg-white border border-gb-cream-200 rounded-gb-lg p-4 mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-xs text-gb-cream-500 mb-1">{t('hall_type')}</p>
            <p className="font-display font-semibold text-gb-dark-900">{hall.type}</p>
          </div>
          <div>
            <p className="text-xs text-gb-cream-500 mb-1">{t('capacity')}</p>
            <p className="font-mono text-gb-dark-800">{hall.capacity}</p>
          </div>
          <div>
            <p className="text-xs text-gb-cream-500 mb-1">{t('sound_system')}</p>
            <p className="text-sm text-gb-dark-700">{hall.sound}</p>
          </div>
          <div>
            <p className="text-xs text-gb-cream-500 mb-1">{t('projection')}</p>
            <p className="text-sm text-gb-dark-700">{hall.projection}</p>
          </div>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="group relative cursor-pointer overflow-hidden rounded-gb-lg border border-gb-cream-200 hover:border-gb-gold-300 transition-all duration-300 hover:shadow-gb-lg card-gb"
            onClick={() => openLightbox(index)}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={photo.url}
                alt={lang === 'zh' ? photo.captionZh : photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-gb-dark-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-sm text-white font-medium">
                {lang === 'zh' ? photo.captionZh : photo.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Seat Map Link */}
      <div className="mt-8 text-center">
        <Link
          to={`/theater/${theaterId}/hall/${hallId}/seats`}
          className="btn-gold inline-flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4V3a9 9 0 018-2c.552 0 1 .448 1 1v7a2 2 0 01-2 2h-2v7a1 1 0 01-1 1h-3a2 2 0 00-2 2v3a2 2 0 01-2 2z"/>
          </svg>
          {t('view_seats')}
        </Link>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-gb-dark-950/95 flex items-center justify-center" onClick={closeLightbox}>
          <button
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          <div className="max-w-5xl max-h-[85vh] px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[lightboxIndex].url}
              alt={lang === 'zh' ? photos[lightboxIndex].captionZh : photos[lightboxIndex].caption}
              className="max-w-full max-h-[80vh] object-contain rounded-gb-lg"
            />
            <p className="text-center text-white/80 mt-4 text-sm">
              {lightboxIndex + 1} / {photos.length} — {lang === 'zh' ? photos[lightboxIndex].captionZh : photos[lightboxIndex].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
