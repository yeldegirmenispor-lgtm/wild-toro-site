import ArticleLayout from '../components/ArticleLayout'

export default function BogaOyunuRehberi() {
  return (
    <ArticleLayout
      title="Boğa Oyunu Wild Toro | Tam Rehber"
      description="Boğa oyunu Wild Toro tam rehberi. Matador oyunu olarak da bilinen Wild Toro'nun tüm özellikleri, mekanikleri ve oynama kılavuzu."
      keywords="boğa oyunu, boğa oyunu wild toro, matador oyunu slot, boğa oyunu oyna, wild toro rehber"
    >
      <p>
        Türkiye'de "boğa oyunu" olarak bilinen Wild Toro, ELK Studios tarafından geliştirilen
        İspanyol boğa güreşi (corrida) temalı bir slot oyunudur. "Matador oyunu" olarak da anılan
        bu oyun, 5×4 grid yapısı ve 178 Ways to Win sistemiyle slot dünyasında eşsiz bir yere sahiptir.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Boğa Oyunu Nedir?</h2>
      <p>
        Boğa oyunu Wild Toro, İspanyol boğa güreşi geleneğinden ilham alan bir slot oyunudur.
        Oyundaki ana karakter Toro (boğa), Walking Wild mekaniğinin kalbidir. Matador ise
        Toro'dan kaçan ve makaralarda Wild sembol bırakan ikinci özel karakterdir.
      </p>
      <p>
        "Boğa oyunu" ismi, Türkiye'deki slot oyuncuları arasında Wild Toro'yu tanımlamak için
        kullanılan en yaygın tabirdir. Ayrıca "matador oyunu", "yürüyen boğa oyunu" ve
        "İspanyol boğa slotu" gibi isimlerle de aranmaktadır.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Boğa Oyununun Özellikleri</h2>
      <div className="glass rounded-xl p-6 my-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            ['5×4', 'Grid Yapısı'],
            ['178', 'Kazanç Yolu'],
            ['%96.40', 'RTP Oranı'],
            ['5.000x', 'Maks Kazanç'],
          ].map(([val, label]) => (
            <div key={label} className="p-3 bg-white/5 rounded-lg">
              <div className="text-xl font-bold text-gold">{val}</div>
              <div className="text-xs text-white/50 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Boğa Oyununda Toro (Boğa) Karakteri</h2>
      <p>
        Toro, oyunun ana Wild sembolüdür. Normal oyunda standart Wild gibi davranır — diğer sembollerin
        yerine geçebilir. Ancak free spin turunda Walking Wild mekaniği aktif olur ve Toro makaraları
        soldan sağa geçerek her turda bir sütun ilerler.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Matador Karakteri</h2>
      <p>
        Matador, boğa güreşindeki toreador figürüdür. Wild Toro'da Matador, Toro göründüğünde kaçar
        ve makaralarda rastgele konumlara atlayarak ek Wild semboller oluşturur. Bu dinamik, oyuna
        ekstra heyecan ve kazanç potansiyeli katar.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Boğa Oyunu Neden Farklı?</h2>
      <p>
        Wild Toro, Pragmatic Play veya diğer büyük stüdyoların slot oyunlarından temelden farklıdır:
      </p>
      <ul className="list-disc list-inside space-y-2 text-white/70 my-4">
        <li>Cluster Pays veya standart payline yok — 178 Ways to Win</li>
        <li>Yürüyen Wild (Walking Wild) mekaniği — sektör benzersizi</li>
        <li>Dinamik Matador Wild sistemi</li>
        <li>ELK Studios'a özgü Bet Levels bahis stratejisi</li>
        <li>İspanyol boğa güreşi teması — görsel ve tematik zenginlik</li>
      </ul>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">ELK Studios ve Boğa Oyunu</h2>
      <p>
        ELK Studios, İsveç merkezli bağımsız bir oyun geliştirme stüdyosudur. Wild Toro, stüdyonun
        en popüler ve en çok tanınan oyunlarından biridir. ELK Studios, yenilikçi mekanikler ve
        yüksek kaliteli görseller konusundaki üstünlüğüyle bilinir.
      </p>
      <p>
        Boğa oyunu Wild Toro'nun başarısı üzerine ELK Studios, Wild Toro II adında bir devam oyunu da
        geliştirmiştir. Ancak orijinal Wild Toro, Walking Wild mekaniğinin sadeliği ve etkisi
        açısından oyuncular arasında hala en sevilen versiyon olma özelliğini korumaktadır.
      </p>
    </ArticleLayout>
  )
}
