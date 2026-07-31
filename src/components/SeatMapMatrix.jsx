import React, { useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'

/**
 * SeatMapMatrix - Cinema ParadisE style seat selection
 * Features:
 * - Theater curtain backdrop
 * - Seats arranged in grid with labels
 * - Some seats form words (letter patterns)
 * - VIP seats with special styling
 * - Interactive selection with hover effects
 */

// Letter patterns mapped to seat coordinates {rowIndex: [colIndices]}
const LETTER_PATTERNS = {
  'C': { 0: [0,1,2,3,4], 1: [0], 2: [0], 3: [0], 4: [0,1,2,3,4] },
  'I': { 0: [0,1,2,3,4], 1: [2], 2: [2], 3: [2], 4: [0,1,2,3,4] },
  'N': { 0: [0,4], 1: [0,1,4], 2: [0,2,4], 3: [0,3,4], 4: [0,4] },
  'E': { 0: [0,1,2,3,4], 1: [0], 2: [0,1,2,3], 3: [0], 4: [0,1,2,3,4] },
  'M': { 0: [0,4], 1: [0,1,3,4], 2: [0,2,4], 3: [0,4], 4: [0,4] },
  'O': { 0: [1,2,3], 1: [0,4], 2: [0,4], 3: [0,4], 4: [1,2,3] },
  'V': { 0: [0,4], 1: [0,4], 2: [0,4], 3: [1,3], 4: [2] },
  'Y': { 0: [0,4], 1: [0,4], 2: [1,2,3], 3: [2], 4: [2] },
  'S': { 0: [0,1,2,3,4], 1: [0], 2: [0,1,2,3,4], 3: [4], 4: [0,1,2,3,4] },
  'P': { 0: [0,1,2,3,4], 1: [0,4], 2: [0,1,2,3,4], 3: [0], 4: [0] },
  'A': { 0: [2], 1: [1,3], 2: [0,4], 3: [0,1,2,3,4], 4: [0,4] },
  'R': { 0: [0,1,2,3,4], 1: [0,4], 2: [0,1,2,3,4], 3: [0,2], 4: [0,3,4] },
  'D': { 0: [0,1,2,3], 1: [0,4], 2: [0,4], 3: [0,4], 4: [0,1,2,3] },
}

function createWordPattern(word, startRow, startCol) {
  const pattern = {}
  let currentCol = startCol
  for (const char of word) {
    const letter = LETTER_PATTERNS[char.toUpperCase()]
    if (letter) {
      Object.entries(letter).forEach(([rowIdx, cols]) => {
        const r = startRow + parseInt(rowIdx)
        if (!pattern[r]) pattern[r] = []
        cols.forEach(c => pattern[r].push(currentCol + c))
      })
    }
    currentCol += 6
  }
  return pattern
}

export default function SeatMapMatrix({
  seats,
  hall,
  selectedSeats = [],
  onSeatToggle,
  onPayment,
  showWords = true,
  words = [] // Array of { text, startRow, startCol }
}) {
  const { t, lang } = useLang()
  const [hoveredSeat, setHoveredSeat] = useState(null)

  // Build word pattern
  let wordPattern = {}
  if (showWords && words.length > 0) {
    words.forEach(w => {
      const wp = createWordPattern(w.text, w.startRow, w.startCol)
      Object.entries(wp).forEach(([r, cols]) => {
        if (!wordPattern[r]) wordPattern[r] = []
        wordPattern[r].push(...cols)
      })
    })
  }

  // Group seats by row
  const rows = []
  const rowMap = new Map()
  seats.forEach(seat => {
    if (!rowMap.has(seat.row)) {
      rowMap.set(seat.row, [])
      rows.push(seat.row)
    }
    rowMap.get(seat.row).push(seat)
  })
  rows.sort()

  const isInWord = (rowIdx, colIdx) => {
    return wordPattern[rowIdx]?.includes(colIdx) || false
  }

  const maxCols = Math.max(...seats.map(s => s.col))
  const isWordCol = (colIdx) => {
    return Object.values(wordPattern).some(cols => cols.includes(colIdx))
  }

  return (
    <div className="relative">
      {/* Curtain top */}
      <div className="curtain h-12 sm:h-16 rounded-t-gb-lg overflow-hidden mb-1 shadow-gb" />

      {/* Screen */}
      <div className="bg-gb-dark-900/80 py-4 px-8 mb-6 rounded-gb">
        <div className="screen-shape h-2 mx-auto max-w-md" />
        <p className="text-center text-xs text-gb-cream-400 mt-2 font-mono tracking-[0.3em]">
          {t('screen_label')}
        </p>
      </div>

      {/* Seat grid */}
      <div className="flex flex-col items-center gap-1.5 pb-6">
        {rows.map((rowLabel, rowIdx) => {
          const rowSeats = rowMap.get(rowLabel)
          return (
            <div key={rowLabel} className="flex items-center gap-1">
              {/* Row label */}
              <span className="w-6 text-xs font-mono text-gb-cream-400 text-right mr-1">
                {rowLabel}
              </span>

              {/* Seats */}
              <div className="flex gap-1">
                {rowSeats.map((seat) => {
                  const isSelected = selectedSeats.some(s => s.id === seat.id)
                  const isHovered = hoveredSeat === seat.id
                  const inWord = showWords && isInWord(rowIdx, seat.col - 1)

                  let seatClass = 'w-6 h-6 sm:w-7 sm:h-7 rounded-sm flex items-center justify-center text-[0.6rem] font-mono transition-all duration-200 '

                  if (seat.status === 'occupied') {
                    seatClass += 'seat-occupied'
                  } else if (isSelected) {
                    seatClass += 'seat-selected'
                  } else if (seat.type === 'vip') {
                    seatClass += 'seat-vip'
                  } else if (inWord) {
                    seatClass += 'bg-gb-gold-300 border-gb-gold-500 hover:bg-gb-gold-400 cursor-pointer border'
                  } else {
                    seatClass += 'seat-available'
                  }

                  return (
                    <button
                      key={seat.id}
                      className={seatClass}
                      data-seat-id={seat.id}
                      data-seat-available={seat.status !== 'occupied' ? 'true' : 'false'}
                      onClick={() => seat.status !== 'occupied' && onSeatToggle(seat)}
                      onMouseEnter={() => setHoveredSeat(seat.id)}
                      onMouseLeave={() => setHoveredSeat(null)}
                      disabled={seat.status === 'occupied'}
                      title={seat.status === 'occupied' ? t('legend_occupied') : seat.type === 'vip' ? t('legend_vip') : t('legend_available')}
                    >
                      {inWord && !isSelected ? (
                        <span className="text-gb-dark-900 font-semibold text-[0.55rem] select-none">
                          {String.fromCharCode(65 + ((seat.col - 1) % 26))}
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </div>

              {/* Row label right */}
              <span className="w-6 text-xs font-mono text-gb-cream-400 ml-1">
                {rowLabel}
              </span>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-4 border-t border-gb-cream-200">
        {[
          { cls: 'w-5 h-5 seat-available', label: t('legend_available') },
          { cls: 'w-5 h-5 seat-selected', label: t('legend_selected') },
          { cls: 'w-5 h-5 seat-occupied', label: t('legend_occupied') },
          { cls: 'w-5 h-5 seat-vip', label: t('legend_vip') },
          { cls: 'w-5 h-5 bg-gb-gold-300 border-gb-gold-500 border rounded-sm', label: lang === 'zh' ? '字母' : 'Letter' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className={item.cls} />
            <span className="text-xs text-gb-dark-500">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Selected info */}
      {selectedSeats.length > 0 && (
        <div className="mt-6 p-4 bg-gb-cream-100 rounded-gb-lg border border-gb-cream-200">
          <div className="flex items-center justify-between mb-3">
            <span className="font-display font-semibold text-gb-dark-900">
              {t('selected_seats')} ({selectedSeats.length})
            </span>
            <span className="font-mono text-lg font-bold text-gb-red-700">
              {t('currency')}
              {selectedSeats.reduce((sum, s) => sum + (s.type === 'vip' ? (s.price * 1.5) : s.price), 0)}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {selectedSeats.map(s => (
              <span key={s.id} className="inline-flex items-center gap-1 px-2 py-0.5 bg-gb-red-50 text-gb-red-700 rounded-gb text-xs font-medium">
                {s.row}{s.col}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onSeatToggle(null, true)}
              className="px-4 py-2 text-xs text-gb-dark-500 hover:text-gb-dark-700 border border-gb-cream-300 rounded-gb hover:bg-gb-cream-200 transition-colors"
            >
              {t('clear_selection')}
            </button>
            <button
              onClick={() => onPayment && onPayment()}
              className="btn-primary text-xs px-6 py-2"
            >
              {t('proceed_payment')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
