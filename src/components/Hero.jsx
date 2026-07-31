import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function Hero() {
  const { t, lang } = useLang()

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background with curtain feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-gb-red-900 via-gb-red-800 to-gb-brown-800" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.03) 40px,
            rgba(255,255,255,0.03) 41px
          )`,
        }}
      />

      {/* Soft glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gb-gold-400/20 rounded-full blur-[100px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gb-pink-400/15 rounded-full blur-[80px] animate-pulse-soft" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Decorative top line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gb-gold-400/50" />
          <svg className="w-6 h-6 text-gb-gold-400/70" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6L7.9 14 2 9.4h7.6z" />
          </svg>
          <div className="h-px w-16 bg-gb-gold-400/50" />
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
          {t('hero_title')}
        </h1>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gb-gold-300 mb-8 leading-tight">
          {t('hero_title_highlight')}
        </h2>
        <p className="text-lg sm:text-xl text-gb-cream-200/80 max-w-2xl mx-auto mb-12 leading-relaxed">
          {t('hero_subtitle')}
        </p>

        {/* Ticket-styled CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/movies"
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-gb-gold-500 to-gb-gold-600 text-white px-8 py-4 rounded-gb-lg font-medium text-sm tracking-wide shadow-gb-lg hover:shadow-gb-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            {t('hero_search_btn')}
          </Link>
          <Link
            to="/theaters"
            className="group relative inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-gb-lg font-medium text-sm tracking-wide hover:bg-white/20 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            {t('hero_theater_btn')}
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 flex items-center justify-center gap-8 sm:gap-12">
          {[
            { value: '12+', label: lang === 'zh' ? '城市' : 'Cities' },
            { value: '50+', label: lang === 'zh' ? '影院' : 'Theaters' },
            { value: '∞', label: lang === 'zh' ? '电影' : 'Movies' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold text-gb-gold-300">{stat.value}</div>
              <div className="text-xs text-gb-cream-300/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom curtain */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80V40C120 60 240 20 360 40C480 60 600 20 720 40C840 60 960 20 1080 40C1200 60 1320 20 1440 40V80H0Z" fill="#f5ebe0"/>
        </svg>
      </div>
    </section>
  )
}
