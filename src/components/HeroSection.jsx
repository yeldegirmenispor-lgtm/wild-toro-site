import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-night-blue-dark via-dark-bg to-dark-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,40,40,0.15)_0%,transparent_70%)]" />

      {/* Arena pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(249,168,37,0.1) 50px, rgba(249,168,37,0.1) 51px),
                          repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(249,168,37,0.1) 50px, rgba(249,168,37,0.1) 51px)`
      }} />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Toro emoji animated */}
        <div className="text-8xl md:text-9xl mb-6 animate-float">🐂</div>

        <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl mb-4">
          <span className="text-gold">WILD</span>{' '}
          <span className="text-bull-red">TORO</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/80 font-display mb-2">
          Boğa Oyunu | ELK Studios
        </p>

        <p className="text-base md:text-lg text-white/60 max-w-2xl mx-auto mb-8 leading-relaxed">
          İspanyol boğa güreşi temasını slot dünyasına taşıyan Wild Toro, 5×4 grid yapısı,
          178 Ways to Win sistemi, Toro Yürüyen Wild mekaniği ve Matador Wild özellikleriyle
          benzersiz bir oyun deneyimi sunar.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
          {[
            ['5×4', 'Grid'],
            ['178', 'Ways to Win'],
            ['%96.40', 'RTP'],
            ['5.000x', 'Maks Kazanç'],
          ].map(([val, label]) => (
            <div key={label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gold">{val}</div>
              <div className="text-xs md:text-sm text-white/50">{label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/wild-toro"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-bull-red to-bull-red-dark text-white font-bold text-lg rounded-xl animate-pulse-glow hover:scale-105 transition-transform no-underline"
          >
            🎰 Hemen Oyna
          </Link>
          <Link
            to="/wild-toro-nasil-oynanir"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gold/50 text-gold font-bold text-lg rounded-xl hover:bg-gold/10 transition-all no-underline"
          >
            📖 Nasıl Oynanır?
          </Link>
        </div>

        {/* Provider badge */}
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm">
          <span>🎮</span> ELK Studios | İsveç Merkezli Bağımsız Stüdyo
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/30 text-2xl">
        ↓
      </div>
    </section>
  )
}
