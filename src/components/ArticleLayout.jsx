import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function ArticleLayout({ title, description, keywords, children }) {
  return (
    <>
      <Helmet>
        <title>{title} | Wild Toro</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
      </Helmet>
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link to="/" className="hover:text-gold transition-colors no-underline text-white/40">Anasayfa</Link>
            <span>/</span>
            <span className="text-white/60">{title}</span>
          </nav>

          <article className="prose prose-invert max-w-none">
            <h1 className="font-display font-bold text-3xl md:text-5xl text-white mb-6">
              {title}
            </h1>
            <div className="text-white/70 leading-relaxed space-y-6 text-base">
              {children}
            </div>
          </article>

          {/* Related Links */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="font-display font-bold text-xl text-gold mb-4">İlgili İçerikler</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { to: '/wild-toro', label: 'Wild Toro Demo Oyna', icon: '🎰' },
                { to: '/wild-toro-nasil-oynanir', label: 'Nasıl Oynanır?', icon: '📖' },
                { to: '/wild-toro-taktikleri', label: 'Taktikler', icon: '🎯' },
                { to: '/wild-toro-free-spin', label: 'Free Spin Rehberi', icon: '⭐' },
                { to: '/wild-toro-rtp', label: 'RTP Analizi', icon: '📊' },
                { to: '/casino-incelemeleri', label: 'Casino İncelemeleri', icon: '🏆' },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center gap-3 px-4 py-3 glass rounded-xl text-white/70 hover:text-gold transition-all no-underline text-sm"
                >
                  <span>{link.icon}</span> {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
