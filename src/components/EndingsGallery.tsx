import { ENDINGS } from '../data/scenarios';
import { Lock, CheckCircle2, ArrowLeft } from 'lucide-react';

interface EndingsGalleryProps {
  unlockedIds: string[];
  onBack: () => void;
}

export function EndingsGallery({ unlockedIds, onBack }: EndingsGalleryProps) {
  const allEndings = Object.values(ENDINGS);
  const unlockedSet = new Set(unlockedIds);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#16587B]/15 pb-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#16587B] mb-1">
            Dönem Arşivi
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2938]">
            Absürt Sonlar ve Mezuniyetler
          </h1>
          <p className="text-sm sm:text-base text-[#456577] mt-2">
            Şu ana kadar{' '}
            <span className="font-mono-tabular font-bold text-[#16587B]">
              {unlockedIds.length} / {allEndings.length}
            </span>{' '}
            farklı sonu keşfettin.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2.5 rounded-lg border border-[#16587B]/25 text-sm font-semibold text-[#16587B] hover:bg-[#C7DFEC]/40 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Simülasyona Dön</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {allEndings.map((ending) => {
          const isUnlocked = unlockedSet.has(ending.id);
          const isGrad = ending.type === 'graduation';

          return (
            <article
              key={ending.id}
              className={`rounded-2xl p-5 border transition-colors ${
                isUnlocked
                  ? 'bg-[#FAF6EC] border-[#16587B]/25'
                  : 'bg-[#EAE0C8]/45 border-[#16587B]/12'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular mb-3">
                <span
                  className={`font-bold ${
                    !isUnlocked
                      ? 'text-[#456577]'
                      : isGrad
                      ? 'text-[#16587B]'
                      : 'text-[#9E2A2B]'
                  }`}
                >
                  {isUnlocked ? ending.stamp : 'KİLİTLİ SON'}
                </span>
                {isUnlocked ? (
                  <CheckCircle2 className="w-4 h-4 text-[#16587B] shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-[#456577] shrink-0" />
                )}
              </div>

              {isUnlocked ? (
                <>
                  <h2 className="font-display text-xl font-bold text-[#0F2938] leading-snug mb-2">
                    {ending.title}
                  </h2>
                  <p className="text-sm text-[#456577] leading-relaxed mb-4">
                    {ending.story}
                  </p>
                  <p className="text-xs italic font-medium text-[#16587B] border-t border-[#16587B]/12 pt-3">
                    {ending.badgeQuote}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display text-xl font-bold text-[#456577] leading-snug mb-2">
                    ???
                  </h2>
                  <p className="text-sm text-[#456577] leading-relaxed">
                    İpucu: {ending.hint}
                  </p>
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
