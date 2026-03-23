import ArticleLayout from '../components/ArticleLayout'

export default function FreeSpinRehberi() {
  return (
    <ArticleLayout
      title="Wild Toro Free Spin Rehberi | Toro Walking Wild Turu"
      description="Wild Toro free spin rehberi. Scatter kombinasyonları, Toro Walking Wild turu, Matador Wild mekaniği ve bedava dönüş kazanma yolları."
      keywords="wild toro free spin, boğa oyunu bedava dönüş, wild toro scatter, wild toro walking wild turu"
    >
      <p>
        Wild Toro'da free spin turu, oyunun en heyecan verici ve en kazançlı bölümüdür. ELK Studios'un
        boğa oyununda free spin turuna ulaşmak, Toro Walking Wild mekaniğinin aktif hale gelmesi ve
        büyük kazanç potansiyelinin açılması demektir. Bu rehberde free spin turunu detaylı inceliyoruz.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Free Spin Nasıl Kazanılır?</h2>
      <p>
        Free spin turu, Scatter sembollerinin belirli sayıda görülmesiyle tetiklenir. Scatter sembolleri
        makaralarda herhangi bir konumda görünebilir ve payline üzerinde olmak zorunda değildir.
      </p>

      <div className="glass rounded-xl p-6 my-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 bg-white/5 rounded-xl">
            <div className="text-4xl mb-3">⭐⭐⭐</div>
            <div className="text-2xl font-bold text-gold">10 Free Spin</div>
            <p className="text-white/50 text-sm mt-2">3 Scatter sembolü</p>
          </div>
          <div className="p-4 bg-white/5 rounded-xl border border-gold/20">
            <div className="text-4xl mb-3">⭐⭐⭐⭐</div>
            <div className="text-2xl font-bold text-gold">15 Free Spin</div>
            <p className="text-white/50 text-sm mt-2">4 Scatter sembolü</p>
          </div>
          <div className="p-4 bg-gold/10 rounded-xl border border-gold/30">
            <div className="text-4xl mb-3">⭐⭐⭐⭐⭐</div>
            <div className="text-2xl font-bold text-gold">20 Free Spin</div>
            <p className="text-white/50 text-sm mt-2">5 Scatter sembolü</p>
          </div>
        </div>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Free Spin Turunda Ne Olur?</h2>
      <p>
        Free spin turu başladığında Toro Walking Wild mekaniği aktif hale gelir. Bu, normal oyundan tamamen
        farklı bir deneyim sunar. Toro Wild sembolü 5. makarada görünür ve her spinde bir sütun sola kayar.
      </p>

      <div className="glass rounded-xl p-6 my-6">
        <h3 className="font-bold text-white mb-4">Toro Yolculuğu Adım Adım:</h3>
        <div className="space-y-3">
          {[
            'Spin 1: Toro 5. makarada — tüm sütun Wild',
            'Spin 2: Toro 4. makaraya kayar — tüm sütun Wild + Matadorlar kaçar',
            'Spin 3: Toro 3. makaraya kayar — ortada dev Wild alan',
            'Spin 4: Toro 2. makaraya kayar — sol taraf Wild doluyor',
            'Spin 5: Toro 1. makaraya kayar — son büyük kazanç fırsatı',
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <span className="w-8 h-8 bg-bull-red/30 rounded-full flex items-center justify-center text-bull-red font-bold text-sm">{i + 1}</span>
              <span className="text-white/70 text-sm">{step}</span>
            </div>
          ))}
        </div>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Matador Wild Free Spin Etkisi</h2>
      <p>
        Free spin turunda Matador figürleri Toro'dan kaçar ve makaralarda rastgele konumlara atlayarak
        ek Wild sembolleri oluşturur. Bu, Toro'nun zaten Wild yaptığı sütunlara ek olarak diğer
        sütunlarda da Wild'ların oluşmasını sağlar.
      </p>
      <p>
        En iyi senaryoda, birden fazla Matador farklı sütunlara kaçar ve Toro ile birlikte makaraların
        büyük bölümü Wild sembollerle dolar. Bu durum 178 Ways to Win sistemi üzerinden devasa kazançlar üretir.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Free Spin İçin Bet Levels Stratejisi</h2>
      <p>
        ELK Bet Levels sistemi free spin olasılığınızı doğrudan etkiler. Boost (1.5x) ve Hammer (2x) modları
        scatter olasılığını artırır, böylece free spin turuna daha hızlı ulaşabilirsiniz. Ancak daha yüksek
        bahis maliyetine sahip olduğunuzu unutmayın.
      </p>
    </ArticleLayout>
  )
}
