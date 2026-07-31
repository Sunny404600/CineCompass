import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useLang } from '../context/LanguageContext.jsx'

export default function TicketStub({ movie, theater, hall, selectedSeats, totalPrice, onClose }) {
  const { t, lang } = useLang()
  const [stage, setStage] = useState('entering') // entering -> presenting -> tearing -> torn
  const [showConfetti, setShowConfetti] = useState(false)
  const [showSavePreview, setShowSavePreview] = useState(false)
  const [cancelFlash, setCancelFlash] = useState(false)
  const ticketRef = useRef(null)

  const barcodeBars = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    width: 1 + ((i * 7 + 3) % 4),
    height: 28 + ((i * 11 + 5) % 16),
    opacity: 0.6 + ((i * 13 + 7) % 40) / 100,
  })), [])

  const confettiParticles = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    left: (i * 37 + 13) % 100,
    delay: ((i * 7 + 3) % 80) / 100,
    duration: 1.5 + ((i * 11 + 5) % 100) / 100,
    rotate: (i * 53 + 17) % 360,
    color: ['#c73e3a', '#c9a84c', '#f4e4c1', '#e8b4b8', '#8b6914'][i % 5],
  })), [])

  // Auto-tear after showing the ticket
  useEffect(() => {
    const t1 = setTimeout(() => {
      setStage('presenting')
      setShowConfetti(true)
    }, 800)
    const t2 = setTimeout(() => setStage('tearing'), 3000)
    const t3 = setTimeout(() => setStage('torn'), 4200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const handleCancel = () => {
    setCancelFlash(true)
    setTimeout(() => onClose(), 500)
  }
  const handleSave = () => setShowSavePreview(true)
  const handleDownload = () => {
    alert(lang === 'zh' ? '票根已保存到相册' : 'Ticket saved to gallery')
    setShowSavePreview(false)
    onClose()
  }

  const seatLabels = selectedSeats.map(s => `${s.row}${s.col}`).join(', ')
  const ticketId = useMemo(() => `CC-${Date.now().toString(36).toUpperCase()}`, [])
  const today = new Date().toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
  const posterUrl = movie?.poster_path?.startsWith('http')
    ? movie.poster_path
    : movie?.poster_path
      ? `https://image.tmdb.org/t/p/w185${movie.poster_path}`
      : null

  const isTearing = stage === 'tearing'
  const isTorn = stage === 'torn'
  const stubVisible = !isTorn
  const stubOffsetY = isTearing ? -120 : 0
  const stubRotate = isTearing ? -18 : 0
  const stubOpacity = isTearing ? 0 : 1
  const bodyMarginTop = isTorn ? -8 : 0 // After stub torn, pull body up slightly

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden transition-colors duration-300 ${
      cancelFlash ? 'bg-yellow-400/50' : 'bg-gb-dark-900/70'
    } backdrop-blur-md`}>
      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {confettiParticles.map((p, i) => (
            <div key={i} className="absolute w-2 h-2 rounded-sm animate-confetti"
              style={{
                left: `${p.left}%`, top: '-10px', backgroundColor: p.color,
                animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
                transform: `rotate(${p.rotate}deg)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Ticket container */}
      <div
        className="relative"
        style={{
          perspective: '1200px',
          transform: stage === 'entering' ? 'scale(0.6) translateY(50px)' : 'scale(1) translateY(0)',
          opacity: stage === 'entering' ? 0 : 1,
          transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <div ref={ticketRef} className="relative" style={{ transformStyle: 'preserve-3d' }}>

          {/* === TOP STUB (ADMIT ONE — tearable part) === */}
          {stubVisible && (
            <div
              className="relative bg-gb-red-700 text-white rounded-t-gb-lg px-5 sm:px-6 pt-4 pb-1 overflow-hidden select-none"
              style={{
                transform: `translateY(${stubOffsetY}px) rotate(${stubRotate}deg)`,
                opacity: stubOpacity,
                transition: isTearing ? 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
                zIndex: 20,
              }}
            >
              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none">
                <span className="font-display text-6xl font-bold tracking-[0.25em] leading-none">ADMIT ONE</span>
              </div>

              {/* Main text */}
              <div className="relative text-center mb-3">
                <p className="font-mono text-[9px] text-gb-gold-300 tracking-[0.3em] uppercase mb-1 opacity-80">{t('ticket_admit')}</p>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[0.2em] text-gb-cream-100">{t('ticket_admit_one')}</h2>
                <p className="font-mono text-[10px] text-gb-cream-300 mt-1 tracking-wider">{today} &middot; No. {ticketId.slice(-6)}</p>
              </div>

              {/* Bottom perforation dots */}
              <div className="flex justify-between px-1">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-3 bg-gb-cream-100 rounded-full -mb-1.5" />
                ))}
              </div>
            </div>
          )}

          {/* === Zigzag tear line (becomes visible as separator) === */}
          <div
            className="relative h-3 bg-gb-cream-100 overflow-hidden"
            style={{
              marginTop: bodyMarginTop,
              transition: isTearing ? 'margin-top 0.5s ease-out 0.3s' : 'none',
            }}
          >
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 480 12">
              <polyline
                points="0,6 6,0 12,6 18,0 24,6 30,0 36,6 42,0 48,6 54,0 60,6 66,0 72,6 78,0 84,6 90,0 96,6 102,0 108,6 114,0 120,6 126,0 132,6 138,0 144,6 150,0 156,6 162,0 168,6 174,0 180,6 186,0 192,6 198,0 204,6 210,0 216,6 222,0 228,6 234,0 240,6 246,0 252,6 258,0 264,6 270,0 276,6 282,0 288,6 294,0 300,6 306,0 312,6 318,0 324,6 330,0 336,6 342,0 348,6 354,0 360,6 366,0 372,6 378,0 384,6 390,0 396,6 402,0 408,6 414,0 420,6 426,0 432,6 438,0 444,6 450,0 456,6 462,0 468,6 474,0 480,6"
                fill="none" stroke="#c73e3a" strokeWidth="1.5"
              />
              {/* Dashed red tear line overlay */}
              <line x1="0" y1="6" x2="480" y2="6" stroke="#c73e3a" strokeWidth="0.5" strokeDasharray="4 4" />
            </svg>
          </div>

          {/* === MAIN TICKET BODY === */}
          <div
            className="bg-white rounded-b-gb-lg px-5 sm:px-6 pt-4 pb-5 shadow-gb-xl"
            style={{
              transition: isTearing ? 'margin-top 0.4s ease-out 0.2s' : 'none',
              marginTop: bodyMarginTop,
            }}
          >
            {/* Movie poster + info */}
            <div className="flex gap-3 sm:gap-4 mb-4">
              {posterUrl && (
                <div className="flex-shrink-0 w-16 h-24 sm:w-20 sm:h-28 rounded-gb overflow-hidden shadow-gb border border-gb-cream-200">
                  <img src={posterUrl} alt={movie?.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-base sm:text-lg font-bold text-gb-dark-900 leading-tight">
                  {movie?.title || t('ticket_movie')}
                </h3>
                <p className="text-xs text-gb-cream-500 mt-1 truncate">{theater?.name || ''}</p>
                <p className="text-xs text-gb-cream-500 truncate">{hall?.name || ''}</p>
                {movie?.vote_average && (
                  <div className="mt-2 inline-flex items-center gap-1.5 bg-gb-gold-50 text-gb-gold-700 px-2 py-0.5 rounded-gb text-xs font-medium">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {movie.vote_average}
                  </div>
                )}
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
              <div className="bg-gb-cream-50 rounded-gb p-2.5 sm:p-3">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gb-cream-500 mb-0.5">{t('ticket_seats')}</p>
                <p className="font-mono text-xs sm:text-sm font-bold text-gb-dark-900">{seatLabels || '—'}</p>
              </div>
              <div className="bg-gb-cream-50 rounded-gb p-2.5 sm:p-3">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gb-cream-500 mb-0.5">{t('ticket_count')}</p>
                <p className="font-mono text-xs sm:text-sm font-bold text-gb-dark-900">{selectedSeats.length} {t('seats_unit')}</p>
              </div>
              <div className="bg-gb-cream-50 rounded-gb p-2.5 sm:p-3">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gb-cream-500 mb-0.5">{t('ticket_time')}</p>
                <p className="font-mono text-xs sm:text-sm font-bold text-gb-dark-900">{today}</p>
              </div>
              <div className="bg-gb-gold-50 rounded-gb p-2.5 sm:p-3 border border-gb-gold-200">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gb-gold-600 mb-0.5">{t('ticket_total')}</p>
                <p className="font-mono text-base sm:text-lg font-bold text-gb-red-700">{t('currency')}{totalPrice.toFixed(0)}</p>
              </div>
            </div>

            {/* Barcode */}
            <div className="flex items-end gap-[2px] justify-center mb-2">
              {barcodeBars.map((bar, i) => (
                <div key={i} className="bg-gb-dark-800 animate-barcode-shimmer"
                  style={{
                    width: `${bar.width}px`, height: `${bar.height}px`,
                    opacity: bar.opacity, animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
            </div>
            <p className="text-center font-mono text-[9px] text-gb-cream-500 tracking-[0.3em]">{ticketId}</p>

            {/* Actions */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleCancel}
                className={`flex-1 py-2.5 text-sm border rounded-gb font-medium transition-all duration-300 ${
                  cancelFlash
                    ? 'bg-yellow-300 border-yellow-500 text-yellow-900 shadow-lg scale-105'
                    : 'text-gb-dark-500 border-gb-cream-200 hover:bg-gb-cream-100'
                }`}
              >
                {cancelFlash ? (lang === 'zh' ? '正在取消…' : 'Cancelling…') : t('ticket_close')}
              </button>
              <button onClick={handleSave} className="btn-primary flex-1 text-sm py-2.5">
                {t('ticket_save')}
              </button>
            </div>
          </div>

          {/* Gold rivets at corners */}
          <div className="absolute -top-1.5 -left-1.5 w-5 h-5 bg-gb-gold-400 rounded-full shadow-gb z-30 border-2 border-gb-cream-100" />
          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gb-gold-400 rounded-full shadow-gb z-30 border-2 border-gb-cream-100" />
          <div className="absolute -bottom-1.5 -left-1.5 w-5 h-5 bg-gb-gold-400 rounded-full shadow-gb z-30 border-2 border-gb-cream-100" />
          <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-gb-gold-400 rounded-full shadow-gb z-30 border-2 border-gb-cream-100" />
        </div>
      </div>

      {/* Save Preview Overlay */}
      {showSavePreview && (
        <div className="absolute inset-0 z-60 flex items-center justify-center bg-gb-dark-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-gb-lg p-6 max-w-sm w-full shadow-gb-xl animate-ticket-pop">
            <div className="text-center mb-5">
              <div className="w-12 h-12 bg-gb-gold-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gb-gold-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-gb-dark-900">
                {lang === 'zh' ? '票根已生成' : 'Ticket Ready'}
              </h3>
              <p className="text-sm text-gb-cream-500 mt-1">
                {lang === 'zh' ? '你可以保存或分享这张票根' : 'Save or share your ticket'}
              </p>
            </div>

            <div className="border border-gb-cream-200 rounded-gb p-4 mb-5 bg-gb-cream-50/50">
              <div className="flex items-center gap-3 mb-3">
                {posterUrl && (
                  <img src={posterUrl} alt="" className="w-12 h-16 object-cover rounded-gb shadow-sm" />
                )}
                <div className="min-w-0">
                  <p className="font-bold text-sm text-gb-dark-900 truncate">{movie?.title}</p>
                  <p className="text-xs text-gb-cream-500 truncate">{theater?.name}</p>
                  <p className="text-xs text-gb-cream-500">{hall?.name}</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs text-gb-dark-600 pt-2 border-t border-gb-cream-200">
                <span className="font-mono">{seatLabels}</span>
                <span className="font-mono font-bold text-gb-red-700">{t('currency')}{totalPrice.toFixed(0)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button onClick={handleDownload} className="btn-primary w-full py-2.5 flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {lang === 'zh' ? '保存到相册' : 'Save to Gallery'}
              </button>
              <button
                onClick={() => setShowSavePreview(false)}
                className="w-full py-2.5 text-sm text-gb-dark-500 border border-gb-cream-200 rounded-gb hover:bg-gb-cream-100 transition-colors"
              >
                {t('ticket_close')}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shine-sweep {
          0% { transform: translateX(-100%) skewX(-15deg); }
          50% { transform: translateX(300%) skewX(-15deg); }
          100% { transform: translateX(300%) skewX(-15deg); }
        }
      `}</style>
    </div>
  )
}
