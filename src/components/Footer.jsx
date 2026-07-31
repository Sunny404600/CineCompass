import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function Footer() {
  const { t, lang } = useLang()

  return (
    <footer className="bg-gb-dark-950 text-gb-cream-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-gb bg-gradient-to-br from-gb-red-600 to-gb-red-700 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/>
                </svg>
              </div>
              <span className="font-display text-lg font-bold text-gb-cream-100">CineCompass</span>
            </div>
            <p className="text-sm text-gb-cream-400 leading-relaxed">
              {t('footer_about_desc')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-base font-semibold text-gb-cream-100 mb-4">{t('footer_links')}</h4>
            <div className="space-y-2">
              {[ '/', '/movies', '/theaters', '/community' ].map((path, i) => (
                <Link
                  key={path}
                  to={path}
                  className="block text-sm text-gb-cream-400 hover:text-gb-gold-300 transition-colors link-underline"
                >
                  {i === 0 ? t('nav_home') : i === 1 ? t('nav_movies') : i === 2 ? t('nav_theaters') : t('nav_community')}
                </Link>
              ))}
            </div>
          </div>

          {/* Data Source */}
          <div>
            <h4 className="font-display text-base font-semibold text-gb-cream-100 mb-4">{t('footer_data')}</h4>
            <p className="text-sm text-gb-cream-400 leading-relaxed">
              {t('footer_data_desc')}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gb-dark-800 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gb-dark-500">
              © 2024 CineCompass. {t('footer_rights')}
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer" className="text-xs text-gb-dark-500 hover:text-gb-gold-300 transition-colors">
                TMDB
              </a>
              <span className="text-gb-dark-700">|</span>
              <span className="text-xs text-gb-dark-500">Built with React & Tailwind</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
