import { symbols } from '../data/casinos'

export default function SymbolTable() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-3">
          Sembol Tablosu ve <span className="text-gold">Ödeme Değerleri</span>
        </h2>
        <p className="text-center text-white/60 mb-10">Wild Toro 5×4 grid üzerinde 178 kazanç yolu</p>

        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-bull-red/10">
                  <th className="px-4 py-4 text-left text-gold font-display">Sembol</th>
                  <th className="px-4 py-4 text-left text-gold font-display">Tur</th>
                  <th className="px-4 py-4 text-center text-gold font-display">3×</th>
                  <th className="px-4 py-4 text-center text-gold font-display">4×</th>
                  <th className="px-4 py-4 text-center text-gold font-display">5×</th>
                  <th className="px-4 py-4 text-left text-gold font-display hidden md:table-cell">Özel</th>
                </tr>
              </thead>
              <tbody>
                {symbols.map((s, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-2xl mr-2">{s.emoji}</span>
                      <span className="text-white/80">{s.name}</span>
                    </td>
                    <td className="px-4 py-3 text-white/60">{s.type}</td>
                    <td className="px-4 py-3 text-center text-white/80 font-mono">{s.x3}</td>
                    <td className="px-4 py-3 text-center text-white/80 font-mono">{s.x4}</td>
                    <td className="px-4 py-3 text-center text-gold font-bold font-mono">{s.x5}</td>
                    <td className="px-4 py-3 text-white/50 text-xs hidden md:table-cell">{s.special}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
