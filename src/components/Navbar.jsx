import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function Navbar() {
  const { lang, toggleLang, t } = useLang()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const navLinks = [
    { path: '/', label: t('nav_home') },
    { path: '/movies', label: t('nav_movies') },
    { path: '/theaters', label: t('nav_theaters') },
    { path: '/community', label: t('nav_community') },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-gb-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-gb bg-gradient-to-br from-gb-red-700 to-gb-red-800 flex items-center justify-center shadow-gb">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-tight text-gb-dark-900 leading-tight">
                CineCompass
              </span>
              <span className="text-[0.6rem] text-gb-cream-500 tracking-[0.15em] uppercase hidden sm:block">
                {t('appTagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-gb ${
                  isActive(link.path)
                    ? 'text-gb-red-700 bg-gb-red-50/50'
                    : 'text-gb-dark-600 hover:text-gb-dark-900 hover:bg-gb-cream-200/50'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gb-red-700 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gb-dark-500 bg-gb-cream-200/60 hover:bg-gb-cream-200 rounded-gb transition-colors"
            >
              <span className={lang === 'en' ? 'text-gb-red-700 font-semibold' : ''}>EN</span>
              <span className="text-gb-cream-400">|</span>
              <span className={lang === 'zh' ? 'text-gb-red-700 font-semibold' : ''}>中</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-gb hover:bg-gb-cream-200/50 transition-colors focus:outline-none focus:ring-2 focus:ring-gb-red-400"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-5 h-5 text-gb-dark-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass rounded-gb-lg mb-2 overflow-hidden animate-fade-in">
            <div className="px-2 py-2 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-2.5 text-sm font-medium rounded-gb transition-colors ${
                    isActive(link.path)
                      ? 'text-gb-red-700 bg-gb-red-50'
                      : 'text-gb-dark-600 hover:bg-gb-cream-200/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
