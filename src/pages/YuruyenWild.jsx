import ArticleLayout from '../components/ArticleLayout'

export default function YuruyenWild() {
  return (
    <ArticleLayout
      title="Wild Toro Yürüyen Wild (Walking Wild) Sistemi | Toro ve Matador Mekanik Rehberi"
      description="Wild Toro Walking Wild sistemi detaylı analizi. Toro yürüyen wild mekaniği, Matador kaçış dinamiği ve mekanik rehberi."
      keywords="wild toro walking wild, yürüyen wild, toro matador mekanik, wild toro mekanik rehber"
    >
      <p>
        Wild Toro'nun en ayırt edici özelliği, ELK Studios'un özenle tasarladığı Walking Wild (Yürüyen Wild)
        mekaniğidir. Bu sistem, geleneksel slot oyunlarındaki sabit Wild sembollerden tamamen farklıdır ve
        boğa oyununa benzersiz bir derinlik katar.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Walking Wild Nedir?</h2>
      <p>
        Walking Wild, bir Wild sembolünün sabit kalmak yerine makaralarda hareket etmesi mekaniğidir.
        Wild Toro'da Toro (Boğa) sembolü, free spin turunda göründüğünde tüm sütunu kaplar ve her turda
        bir sütun sola kayarak ilerler. Bu "yürüyüş" süresince her turda yeni kazançlar oluşturur.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Toro'nun Yolculuğu — Adım Adım</h2>
      <div className="glass rounded-xl p-6 my-6">
        <div className="space-y-4">
          {[
            { step: 1, title: 'Toro Görünür', desc: 'Free spin turunda Toro 5. makarada (en sağ) belirir ve 4 hücrenin tamamını Wild yapar.', grid: '_ _ _ _ 🐂' },
            { step: 2, title: 'İlk Kayma', desc: 'Toro bir sütun sola kayar (5 → 4). 4. sütunun tamamı Wild olur. Matadorlar kaçar.', grid: '_ _ _ 🐂 _' },
            { step: 3, title: 'Merkeze Doğru', desc: 'Toro 3. sütuna kayar. Ortada dev bir Wild alanı oluşur.', grid: '_ _ 🐂 _ _' },
            { step: 4, title: 'Sol Tarafa Geçiş', desc: 'Toro 2. sütunda. Matador Wild\'ları ile birlikte kazanç katlanır.', grid: '_ 🐂 _ _ _' },
            { step: 5, title: 'Son Hamle', desc: 'Toro 1. sütuna ulaşır. Son büyük kazanç fırsatı. Tur sona erer.', grid: '🐂 _ _ _ _' },
          ].map(item => (
            <div key={item.step} className="flex gap-4 p-4 bg-white/5 rounded-xl">
              <div className="w-10 h-10 bg-bull-red/30 rounded-full flex-shrink-0 flex items-center justify-center text-bull-red font-bold">
                {item.step}
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{item.title}</h3>
                <p className="text-white/60 text-sm mt-1">{item.desc}</p>
                <div className="mt-2 font-mono text-xs text-gold bg-black/20 inline-block px-3 py-1 rounded">
                  {item.grid}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Matador Kaçış Dinamiği</h2>
      <p>
        Walking Wild mekaniğinin ikinci katmanı Matador Wild sistemidir. Toro göründüğünde veya hareket
        ettiğinde, makaralarda bulunan Matador figürleri "kaçar". Kaçarken rastgele konumlara atlar ve
        her atladığı yerde Wild sembol bırakır.
      </p>
      <div className="glass rounded-xl p-6 my-6">
        <h3 className="font-bold text-white mb-3">Matador Kaçış Senaryoları:</h3>
        <ul className="space-y-2 text-white/70 text-sm list-disc list-inside">
          <li><strong className="text-white">Tek Matador:</strong> Bir sütunda ek Wild — orta düzey kazanç artışı</li>
          <li><strong className="text-white">İki Matador:</strong> İki farklı sütunda Wild — büyük kazanç potansiyeli</li>
          <li><strong className="text-white">Üç+ Matador:</strong> Nadir ama muhteşem — makaraların büyük bölümü Wild</li>
        </ul>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Normal Oyun vs Free Spin</h2>
      <p>
        Önemli bir ayrıntı: Toro Wild sembolü <strong>yalnızca free spin turunda</strong> Walking Wild olarak çalışır.
        Normal oyunda (base game) Toro göründüğünde standart Wild gibi davranır ve makaraları gezmez.
        Bu nedenle free spin turuna ulaşmak, büyük kazançlar için kritik öneme sahiptir.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Walking Wild ve 178 Ways to Win Sinerjisi</h2>
      <p>
        Walking Wild mekaniği, 178 Ways to Win sistemiyle mükemmel bir sinerji oluşturur. Toro bir sütunu
        tamamen Wild yaptığında, o sütundaki 4 sembolün hepsi Wild olur. Bu, diğer sütunlardaki her sembolle
        eşleşme yaratır ve 178 kazanç yolunun büyük bölümünün aktif hale gelmesine neden olur.
      </p>
    </ArticleLayout>
  )
}
