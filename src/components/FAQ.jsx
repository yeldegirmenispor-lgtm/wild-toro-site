import { useState } from 'react'
import { faqItems } from '../data/casinos'

export default function FAQ({ items = faqItems, limit }) {
  const [open, setOpen] = useState(null)
  const display = limit ? items.slice(0, limit) : items

  return (
    <section className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-3">
          Sık Sorulan <span className="text-gold">Sorular</span>
        </h2>
        <p className="text-center text-white/60 mb-10">Wild Toro hakkında merak ettikleriniz</p>

        <div className="space-y-3">
          {display.map((item, i) => (
            <div key={i} className="glass rounded-xl overflow-hidden">
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-display font-bold text-white/90 pr-4">{item.q}</span>
                <span className={`text-gold text-xl transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {open === i && (
                <div className="px-6 pb-4 text-white/70 text-sm leading-relaxed border-t border-white/10 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
