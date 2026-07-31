import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function MovieCard({ movie }) {
  const { t, lang } = useLang()
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const posterUrl = movie.poster_path
    ? (movie.poster_path.startsWith('http')
      ? movie.poster_path
      : `https://image.tmdb.org/t/p/w500${movie.poster_path}`)
    : null

  const fallbackUrl = 'https://placehold.co/300x450/ede0cc/735b43?text=No+Poster'

  const rating = movie.vote_average?.toFixed(1) || '0.0'
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : ''
  const genreNames = movie.genres?.map(g => g.name).slice(0, 2).join(', ') ||
    (movie.genre_ids && t(`genre_${movie.genre_ids[0]}`)) || ''

  return (
    <Link to={`/movie/${movie.id}`} className="group focus:outline-none focus:ring-2 focus:ring-gb-red-400 focus:ring-offset-2 rounded-gb">
      <div className="ticket-stub overflow-hidden card-gb h-full flex flex-col">
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden bg-gb-cream-200">
          {!imgLoaded && (
            <div className="absolute inset-0 shimmer" />
          )}
          <img
            src={imgError || !posterUrl ? fallbackUrl : posterUrl}
            alt={movie.title || 'Movie poster'}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gb-dark-950/60 via-transparent to-transparent pointer-events-none" />
          {/* Rating badge */}
          <div className="absolute top-3 right-3">
            <div className="flex items-center gap-1 bg-gb-dark-950/70 backdrop-blur-sm px-2 py-1 rounded-gb">
              <svg className="w-3.5 h-3.5 text-gb-gold-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="text-xs font-semibold text-gb-cream-100">{rating}</span>
            </div>
          </div>
          {/* Year badge */}
          {year && (
            <div className="absolute bottom-3 left-3">
              <span className="text-xs font-mono text-gb-cream-200 bg-gb-dark-950/50 backdrop-blur-sm px-2 py-0.5 rounded-gb">
                {year}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3.5 flex-1 flex flex-col">
          <h3 className="font-display text-sm font-semibold text-gb-dark-900 line-clamp-2 leading-snug mb-1.5 group-hover:text-gb-red-700 transition-colors">
            {movie.title}
          </h3>
          {genreNames && (
            <p className="text-xs text-gb-cream-500 mb-2">{genreNames}</p>
          )}
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xs font-mono text-gb-cream-400">
              {lang === 'zh' ? `${t('rating')}` : ''}{rating}{lang === 'en' ? ` ${t('rating')}` : ''}
            </span>
            <span className="text-xs text-gb-red-700 font-medium group-hover:underline">
              {t('view_details')}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
