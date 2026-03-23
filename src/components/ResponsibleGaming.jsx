export default function ResponsibleGaming() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="glass rounded-2xl p-8 border-bull-red/30 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="font-display font-bold text-2xl text-bull-red mb-4">Sorumlu Oyun Uyarısı</h2>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Kumar bağımlılık yapabilir. Oyunları eğlence amaçlı oynayınız ve kaybedeceğinizden fazlasını
            riske atmayınız. 18 yaşından küçükseniz kumar oynamanız yasaktır.
          </p>
          <p className="text-white/50 text-xs">
            Wild Toro demo versiyonu gerçek para içermez. Gerçek parayla oynamak istiyorsanız,
            lisanslı ve güvenilir siteleri tercih ediniz. Kumar bağımlılığı konusunda yardım almak için
            profesyonel destek merkezlerine başvurabilirsiniz.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-white/40 text-sm">
            <span className="px-3 py-1 border border-bull-red/30 rounded-full text-bull-red font-bold">18+</span>
            <span>Sorumlu Oyun</span>
            <span>|</span>
            <span>Bilgilendirme Amaçlı</span>
          </div>
        </div>
      </div>
    </section>
  )
}
