import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { mockTheaters, getTheaterById, getHallById, getSeatLayout, getHallPhotos } from '../data/mockTheaters.js'
import { mockMovies } from '../data/mockMovies.js'
import SeatMapMatrix from '../components/SeatMapMatrix.jsx'
import TicketStub from '../components/TicketStub.jsx'

export default function SeatSelection() {
  const { theaterId, hallId } = useParams()
  const { t, lang } = useLang()
  const [selectedSeats, setSelectedSeats] = useState([])
  const [showTicket, setShowTicket] = useState(false)

  const theater = getTheaterById(theaterId)
  const hall = getHallById(theaterId, hallId)
  const seats = hall ? getSeatLayout(parseInt(theaterId), hallId) : []

  // Get a movie for display context
  const showtimeMovie = theater?.nowShowing?.[0]
  const movie = showtimeMovie ? mockMovies.find(m => m.id === showtimeMovie) : null

  const handleSeatToggle = (seat, clear = false) => {
    if (clear) {
      setSelectedSeats([])
      return
    }
    if (!seat) return
    setSelectedSeats(prev => {
      const exists = prev.find(s => s.id === seat.id)
      if (exists) {
        return prev.filter(s => s.id !== seat.id)
      }
      return [...prev, { ...seat, price: hall ? (seat.type === 'vip' ? hall.capacity * 0.08 : hall.capacity * 0.05) : 15 }]
    })
  }

  if (!theater || !hall) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-gb-dark-900 mb-4">{t('not_found')}</h2>
        <Link to="/theaters" className="btn-primary inline-flex items-center gap-2">
          {t('nav_theaters')}
        </Link>
      </div>
    )
  }

  // Words to spell in the seat matrix
  const words = [
    { text: 'CINE', startRow: 1, startCol: 2 },
    { text: 'MOVIE', startRow: 7, startCol: 1 },
    { text: 'LUXE', startRow: 13, startCol: 3 },
  ]

  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gb-cream-500 mb-6">
        <Link to="/theaters" className="hover:text-gb-red-700 transition-colors">{t('nav_theaters')}</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
        </svg>
        <span className="text-gb-dark-500">{lang === 'zh' && theater.nameZh ? theater.nameZh : theater.name}</span>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-gb-dark-900 mb-2">
          {t('seat_map_title')}
        </h1>
        <p className="text-gb-dark-400">{t('seat_map_subtitle')}</p>

        {/* Movie & Hall Info */}
        <div className="mt-4 inline-flex items-center gap-4 bg-white border border-gb-cream-200 rounded-gb-lg px-6 py-3">
          {movie && (
            <>
              <div className="flex items-center gap-2">
                <img
                  src={movie.poster_path?.startsWith('http') ? movie.poster_path : `https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                  alt={movie.title}
                  className="w-8 h-12 object-cover rounded-gb"
                />
                <span className="text-sm font-medium text-gb-dark-700">{movie.title}</span>
              </div>
              <div className="w-px h-6 bg-gb-cream-200" />
            </>
          )}
          <span className="text-sm text-gb-dark-500">{hall.name}</span>
          <div className="w-px h-6 bg-gb-cream-200" />
          <span className="text-sm text-gb-cream-500">{hall.capacity} {t('capacity')}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Seat Map */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-gb-lg border border-gb-cream-200 overflow-hidden shadow-gb-lg">
            {/* Curtain Header */}
            <div className="curtain h-14 sm:h-16 flex items-center justify-center">
              <h2 className="font-display text-white text-lg font-semibold tracking-wide">
                {hall.name} — {t('seat_map_title')}
              </h2>
            </div>

            <div className="p-4 sm:p-6">
              <SeatMapMatrix
                seats={seats}
                hall={hall}
                selectedSeats={selectedSeats}
                onSeatToggle={handleSeatToggle}
                onPayment={() => selectedSeats.length > 0 && setShowTicket(true)}
                showWords={true}
                words={words}
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* Selected Ticket */}
          <div className="ticket-stub bg-white p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-gb-dark-900">{t('selected_seats')}</h3>
              <span className="text-sm font-mono text-gb-gold-600">{selectedSeats.length} seats</span>
            </div>

            {selectedSeats.length === 0 ? (
              <p className="text-sm text-gb-cream-500 text-center py-4">{t('no_seats_selected')}</p>
            ) : (
              <>
                <div className="ticket-dash mb-3" />
                <div className="space-y-2 mb-4">
                  {selectedSeats.map(seat => (
                    <div key={seat.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gb-red-500" />
                        <span className="font-mono text-gb-dark-700">{seat.row}{seat.col}</span>
                        <span className="text-xs text-gb-cream-500">
                          {seat.type === 'vip' ? t('vip_price') : t('standard_price')}
                        </span>
                      </div>
                      <span className="font-mono text-gb-dark-600">{t('currency')}{seat.price.toFixed(0)}</span>
                    </div>
                  ))}
                </div>
                <div className="ticket-dash mb-3" />
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-gb-dark-900">{t('total_price')}</span>
                  <span className="font-display text-xl font-bold text-gb-red-700">{t('currency')}{totalPrice.toFixed(0)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSeatToggle(null, true)}
                    className="flex-1 py-2 text-xs text-gb-dark-500 border border-gb-cream-200 rounded-gb hover:bg-gb-cream-100 transition-colors"
                  >
                    {t('clear_selection')}
                  </button>
                  <button
                    onClick={() => setShowTicket(true)}
                    className="btn-primary flex-1 text-xs py-2"
                  >
                    {t('proceed_payment')}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Hall Info */}
          <div className="bg-white border border-gb-cream-200 rounded-gb-lg p-4">
            <h3 className="font-display font-semibold text-gb-dark-900 mb-3">{t('hall_type')}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gb-cream-500">{t('capacity')}</span>
                <span className="font-mono text-gb-dark-700">{hall.capacity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gb-cream-500">{t('sound_system')}</span>
                <span className="text-gb-dark-700">{hall.sound}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gb-cream-500">{t('projection')}</span>
                <span className="text-gb-dark-700">{hall.projection}</span>
              </div>
            </div>
          </div>

          {/* Hall Photos Link */}
          <Link
            to={`/theater/${theaterId}/hall/${hallId}/photos`}
            className="flex items-center justify-center gap-2 w-full py-3 bg-gb-gold-50 text-gb-gold-700 rounded-gb-lg text-sm font-medium hover:bg-gb-gold-100 transition-colors border border-gb-gold-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            {t('view_hall_photos')}
          </Link>
        </div>
      </div>

      {/* Ticket Stub Modal */}
      {showTicket && (
        <TicketStub
          movie={movie}
          theater={theater}
          hall={hall}
          selectedSeats={selectedSeats}
          totalPrice={totalPrice}
          onClose={() => setShowTicket(false)}
        />
      )}
    </div>
  )
}
