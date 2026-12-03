import { ArrowLeft, Flame, GraduationCap, Wallet } from 'lucide-react';

interface HowToPlayProps {
  onBack: () => void;
}

export function HowToPlay({ onBack }: HowToPlayProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#16587B]/15 pb-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#16587B] mb-1">
            Hayatta Kalma Kılavuzu
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2938]">
            Nasıl Oynanır?
          </h1>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2.5 rounded-lg border border-[#16587B]/25 text-sm font-semibold text-[#16587B] hover:bg-[#C7DFEC]/40 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Geri Dön</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#FAF6EC] border border-[#16587B]/20 rounded-2xl p-6">
          <Flame className="w-6 h-6 text-[#16587B] mb-3" />
          <h2 className="font-display text-xl font-bold text-[#0F2938] mb-2">
            Aura Puanı
          </h2>
          <p className="text-sm text-[#456577] leading-relaxed">
            Kampüsteki karizman, soğukkanlılığın ve sosyal enerjindir. %0’a
            düşerse kampüste görünmez olup okulu bırakırsın; %100 yaparsan
            kampüs efsanesine dönüşürsün!
          </p>
        </div>

        <div className="bg-[#FAF6EC] border border-[#16587B]/20 rounded-2xl p-6">
          <GraduationCap className="w-6 h-6 text-[#16587B] mb-3" />
          <h2 className="font-display text-xl font-bold text-[#0F2938] mb-2">
            Not Ortalaması
          </h2>
          <p className="text-sm text-[#456577] leading-relaxed">
            GANO 0.50’nin altına düşerse sınamalı öğrenci olarak dönem kaybedersin.
            3.20 üstünde bitirirsen Yüksek Onur diploması seni bekler.
          </p>
        </div>

        <div className="bg-[#FAF6EC] border border-[#16587B]/20 rounded-2xl p-6">
          <Wallet className="w-6 h-6 text-[#16587B] mb-3" />
          <h2 className="font-display text-xl font-bold text-[#0F2938] mb-2">
            Bütçe (TL)
          </h2>
          <p className="text-sm text-[#456577] leading-relaxed">
            Kantin zamları, fotokopi setleri, ilk buluşma hesapları ve ay sonu
            krizleri bütçeni zorlar. 0 TL’ye düşersen kampüste mahsur kalırsın.
          </p>
        </div>
      </div>

      <div className="bg-[#FAF6EC] border border-[#16587B]/20 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#0F2938] mb-4">
          Dallanan Kaos Kuralları
        </h2>
        <ul className="space-y-3 text-sm sm:text-base text-[#0F2938]/90 leading-relaxed">
          <li>
            1. Her seçim zincirleme yeni olayları tetikler: örneğin kütüphanedeki
            göz teması ilk buluşma hesabı krizine, kantinde langırt rövanşı
            bölüm turnuvasına bağlanır.
          </li>
          <li>
            2. Bazı riskli hamleler şans faktörü içerir: hocanın sandalyesine
            oturmak veya İngilizce dersinde dans etmek auranı uçurabilir ya da
            anında elenmene yol açabilir.
          </li>
          <li>
            3. 14 haftayı devirip mezun olduğunda veya absürt bir sonla elendiğinde
            resmi dönem kartını PNG olarak indirip arkadaşlarınla paylaşabilirsin.
          </li>
        </ul>
      </div>
    </section>
  );
}
