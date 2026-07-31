import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { fetchTrending, isUsingMockData } from '../services/tmdb.js'
import { getMockTrending } from '../data/mockMovies.js'
import { mockCities } from '../data/mockTheaters.js'
import MovieCard from '../components/MovieCard.jsx'
import Hero from '../components/Hero.jsx'
import { MovieCardSkeleton } from '../components/Skeleton.jsx'

export default function Home() {
  const { t, lang } = useLang()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingMock, setUsingMock] = useState(false)

  useEffect(() => {
    async function loadMovies() {
      setLoading(true)
      let data
      if (isUsingMockData) {
        data = getMockTrending()
        setUsingMock(true)
      } else {
        data = await fetchTrending()
        if (!data) {
          data = getMockTrending()
          setUsingMock(true)
        }
      }
      setMovies(data.slice(0, 6))
      setLoading(false)
    }
    loadMovies()
  }, [])

  const features = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      ),
      title: t('feature_search_title'),
      desc: t('feature_search_desc'),
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      ),
      title: t('feature_theater_title'),
      desc: t('feature_theater_desc'),
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
        </svg>
      ),
      title: t('feature_seats_title'),
      desc: t('feature_seats_desc'),
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/>
        </svg>
      ),
      title: t('feature_community_title'),
      desc: t('feature_community_desc'),
    },
  ]

  return (
    <div className="animate-fade-in">
      <Hero />

      {/* Trending Movies */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gb-dark-900 mb-2">
              {t('trending_title')}
            </h2>
            <p className="text-gb-dark-400">{t('trending_subtitle')}</p>
          </div>
          <Link
            to="/movies"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-gb-red-700 hover:text-gb-red-800 transition-colors"
          >
            {lang === 'zh' ? '查看全部' : 'View All'}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        {usingMock && (
          <div className="mb-4 px-4 py-2 bg-gb-gold-50 border border-gb-gold-200 rounded-gb text-xs text-gb-gold-700 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            {t('using_mock_data')}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        <div className="mt-6 text-center sm:hidden">
          <Link
            to="/movies"
            className="inline-flex items-center gap-1 text-sm font-medium text-gb-red-700"
          >
            {lang === 'zh' ? '查看全部电影' : 'View All Movies'}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-16 bg-gb-cream-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gb-dark-900 mb-2">
              {t('cities_title')}
            </h2>
            <p className="text-gb-dark-400">{t('cities_subtitle')}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {mockCities.map((city) => (
              <Link
                key={city.id}
                to={`/theaters?city=${city.id}`}
                className="group relative overflow-hidden rounded-gb-lg bg-white border border-gb-cream-200 hover:border-gb-gold-300 transition-all duration-300 hover:shadow-gb-lg"
              >
                <div className="p-6 text-center">
                  <div className="text-4xl mb-3">{city.emoji}</div>
                  <h3 className="font-display text-lg font-semibold text-gb-dark-900 group-hover:text-gb-red-700 transition-colors">
                    {city.name[lang]}
                  </h3>
                  <p className="text-sm text-gb-cream-500 mt-1">{city.country[lang]}</p>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gb-red-700/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gb-dark-900 mb-2">
            {t('features_title')}
          </h2>
          <p className="text-gb-dark-400">{t('features_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group p-6 bg-white rounded-gb-lg border border-gb-cream-200 hover:border-gb-gold-300 transition-all duration-300 hover:shadow-gb-lg card-gb"
            >
              <div className="w-14 h-14 rounded-gb-lg bg-gradient-to-br from-gb-red-50 to-gb-gold-50 flex items-center justify-center text-gb-red-700 mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-display text-lg font-semibold text-gb-dark-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gb-dark-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
