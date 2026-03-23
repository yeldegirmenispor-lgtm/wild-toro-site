import { useState, useCallback } from 'react'

const SYMBOLS = ['🐂', '🕺', '🌹', '🎺', '🏆', '🎭', '🌟', '🃏', '⭐']
const WEIGHTED = [...Array(1).fill('🐂'), ...Array(1).fill('🕺'), ...Array(2).fill('🌹'), ...Array(2).fill('🎺'), ...Array(3).fill('🏆'), ...Array(3).fill('🎭'), ...Array(4).fill('🌟'), ...Array(5).fill('🃏'), ...Array(1).fill('⭐')]
const ROWS = 4
const COLS = 5

function randomSymbol() {
  return WEIGHTED[Math.floor(Math.random() * WEIGHTED.length)]
}

function createGrid() {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => randomSymbol())
  )
}

function checkWins(grid) {
  const wins = []
  const symbolTypes = [...new Set(grid.flat())]

  for (const sym of symbolTypes) {
    if (sym === '⭐') continue
    let consecutive = 0
    for (let col = 0; col < COLS; col++) {
      const hasInCol = grid.some(row => row[col] === sym || row[col] === '🐂' || row[col] === '🕺')
      if (hasInCol) {
        consecutive++
      } else {
        break
      }
    }
    if (consecutive >= 3) {
      wins.push({ symbol: sym, count: consecutive })
    }
  }
  return wins
}

export default function SlotDemo({ compact = false }) {
  const [grid, setGrid] = useState(createGrid)
  const [spinning, setSpinning] = useState(false)
  const [wins, setWins] = useState([])
  const [balance, setBalance] = useState(10000)
  const [bet, setBet] = useState(20)
  const [totalWin, setTotalWin] = useState(0)
  const [betLevel, setBetLevel] = useState('Level')

  const multiplierMap = { Level: 1, Boost: 1.5, Hammer: 2 }
  const actualBet = bet * multiplierMap[betLevel]

  const spin = useCallback(() => {
    if (spinning || balance < actualBet) return
    setSpinning(true)
    setWins([])
    setTotalWin(0)
    setBalance(b => b - actualBet)

    // Animate
    let count = 0
    const interval = setInterval(() => {
      setGrid(createGrid())
      count++
      if (count >= 10) {
        clearInterval(interval)
        const finalGrid = createGrid()
        setGrid(finalGrid)

        const foundWins = checkWins(finalGrid)
        setWins(foundWins)

        // Calculate winnings
        const payouts = { '🌹': [0, 0, 10, 30, 150], '🎺': [0, 0, 8, 25, 100], '🏆': [0, 0, 5, 15, 75], '🎭': [0, 0, 3, 10, 50], '🌟': [0, 0, 2, 7, 30], '🃏': [0, 0, 1.5, 5, 20] }
        let winAmount = 0
        for (const w of foundWins) {
          const payout = payouts[w.symbol]
          if (payout && payout[w.count - 1]) {
            winAmount += payout[w.count - 1] * actualBet
          }
        }

        // Scatter bonus
        const scatterCount = finalGrid.flat().filter(s => s === '⭐').length
        if (scatterCount >= 3) {
          winAmount += actualBet * 20
        }

        setTotalWin(winAmount)
        setBalance(b => b + winAmount)
        setSpinning(false)
      }
    }, 80)
  }, [spinning, balance, actualBet])

  return (
    <section className={`${compact ? 'py-8' : 'py-16'} px-4`}>
      <div className="max-w-3xl mx-auto">
        {!compact && (
          <>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-3">
              🐂 <span className="text-gold">Wild Toro</span> Demo
            </h2>
            <p className="text-center text-white/60 mb-8">5×4 Grid | 178 Ways to Win | Ücretsiz Oyna</p>
          </>
        )}

        <div className="glass rounded-2xl p-6 md:p-8">
          {/* Bet Level Selector */}
          <div className="flex justify-center gap-2 mb-4">
            {['Level', 'Boost', 'Hammer'].map(level => (
              <button
                key={level}
                onClick={() => setBetLevel(level)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  betLevel === level
                    ? 'bg-bull-red text-white'
                    : 'bg-white/5 text-white/50 hover:bg-white/10'
                }`}
              >
                {level} ({multiplierMap[level]}x)
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="bg-gradient-to-b from-night-blue/50 to-night-blue-dark/50 rounded-xl p-4 mb-6 border border-bull-red/20">
            <div className="grid grid-rows-4 gap-2">
              {grid.map((row, ri) => (
                <div key={ri} className="grid grid-cols-5 gap-2">
                  {row.map((sym, ci) => (
                    <div
                      key={`${ri}-${ci}`}
                      className={`aspect-square flex items-center justify-center rounded-lg text-3xl md:text-4xl transition-all ${
                        spinning ? 'animate-pulse bg-white/10' : 'bg-white/5'
                      } ${
                        wins.some(w => w.symbol === sym) ? 'ring-2 ring-gold bg-gold/10 scale-110' : ''
                      }`}
                    >
                      {sym}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Win Display */}
          {totalWin > 0 && (
            <div className="text-center mb-4 p-3 rounded-xl bg-gold/10 border border-gold/30">
              <span className="text-gold font-bold text-2xl">+{totalWin.toFixed(2)} TL KAZANÇ!</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm">
              <span className="text-white/50">Bakiye:</span>
              <span className="text-gold font-bold ml-1">{balance.toFixed(2)} TL</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setBet(Math.max(1, bet - 5))}
                className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              >-</button>
              <span className="text-white font-bold w-16 text-center">{actualBet.toFixed(0)} TL</span>
              <button
                onClick={() => setBet(Math.min(100, bet + 5))}
                className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              >+</button>
            </div>

            <button
              onClick={spin}
              disabled={spinning || balance < actualBet}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all ${
                spinning || balance < actualBet
                  ? 'bg-white/10 text-white/30 cursor-not-allowed'
                  : 'bg-gradient-to-r from-bull-red to-bull-red-dark text-white hover:scale-105 glow-red'
              }`}
            >
              {spinning ? '...' : '🐂 SPIN'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
