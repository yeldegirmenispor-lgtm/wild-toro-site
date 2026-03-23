import { Link } from 'react-router-dom'

export default function SEOBlock() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-night-blue-dark/20 to-dark-bg">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-8">
          Wild Toro: <span className="text-gold">Boğa Oyunu</span> Hakkında Her Şey
        </h2>

        <div className="prose prose-invert max-w-none text-white/70 text-sm leading-relaxed space-y-4">
          <p>
            Wild Toro, ELK Studios tarafından geliştirilen ve İspanyol boğa güreşi (corrida) temasını slot dünyasına
            taşıyan benzersiz bir oyundur. Türkiye'de "boğa oyunu" veya "matador oyunu" olarak da bilinen Wild Toro,
            5×4 grid yapısı ve 178 Ways to Win sistemiyle geleneksel slot oyunlarından temelden farklıdır.
          </p>
          <p>
            ELK Studios, İsveç merkezli bağımsız bir oyun stüdyosudur ve Wild Toro, stüdyonun en popüler oyunlarından
            biridir. Pragmatic Play veya diğer büyük stüdyoların oyunlarından farklı olarak, Wild Toro Cluster Pays
            veya standart payline sistemi kullanmaz. Bunun yerine 178 farklı kazanç yolu sunar.
          </p>
          <p>
            Oyunun en dikkat çekici özelliği Toro Walking Wild mekaniğidir. Boğa (Toro) Wild sembolü göründüğünde
            tüm makarayı kaplar ve free spin turu boyunca her turda bir sütun sola kayarak ilerler. Bu yolculuk
            sırasında Matador figürleri Toro'dan kaçar ve makaralarda Wild sembolleri bırakır.
          </p>
          <p>
            Wild Toro'nun RTP oranı %96.40 ile sektörel ortalamanın üzerindedir. Orta-yüksek volatiliteye sahip olan
            oyun, tek bir spinde bahsinizin 5.000 katına kadar kazanç potansiyeli sunar. ELK Bet Levels sistemiyle
            üç farklı bahis stratejisi arasından seçim yapabilirsiniz.
          </p>
        </div>

        {/* Internal Links */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { to: '/wild-toro-nasil-oynanir', label: 'Wild Toro Nasıl Oynanır?', icon: '📖' },
            { to: '/wild-toro-taktikleri', label: 'Taktikler ve Strateji', icon: '🎯' },
            { to: '/wild-toro-free-spin', label: 'Free Spin Rehberi', icon: '🎰' },
            { to: '/wild-toro-rtp', label: 'RTP ve Volatilite', icon: '📊' },
            { to: '/boga-oyunu-rehberi', label: 'Boğa Oyunu Rehberi', icon: '🐂' },
            { to: '/wild-toro-yuruyen-wild', label: 'Yürüyen Wild Sistemi', icon: '🚶' },
          ].map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center gap-3 px-4 py-3 glass rounded-xl text-white/70 hover:text-gold hover:border-gold/30 transition-all no-underline text-sm"
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
