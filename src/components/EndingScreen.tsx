import { useState } from 'react';
import { Ending, Stats } from '../types/game';
import { GAZI_LOGO_PATH } from './TitleScreen';
import { downloadEndingCard } from '../utils/shareCard';
import { Copy, Check, Download, RotateCcw, BookOpen } from 'lucide-react';

interface EndingScreenProps {
  playerName: string;
  facultyName: string;
  week: number;
  maxWeeks: number;
  stats: Stats;
  ending: Ending;
  unlockedCount: number;
  totalEndings: number;
  onRestart: () => void;
  onOpenGallery: () => void;
}

export function EndingScreen({
  playerName,
  facultyName,
  week,
  maxWeeks,
  stats,
  ending,
  unlockedCount,
  totalEndings,
  onRestart,
  onOpenGallery,
}: EndingScreenProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const isGraduation = ending.type === 'graduation';

  const handleCopy = async () => {
    const shareText = [
      `🎓 Gazi Hayatta Kalma Simülatörü`,
      `Sonuç: ${ending.title} [${ending.stamp}]`,
      `“${ending.badgeQuote}”`,
      `Hafta: ${week}/${maxWeeks} · Aura: %${Math.max(0, Math.round(stats.aura))} · GANO: ${stats.gpa.toFixed(2)} · Bütçe: ${Math.round(stats.money)} TL`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadEndingCard({
        playerName,
        facultyName,
        week,
        maxWeeks,
        stats,
        ending,
        logoSrc: GAZI_LOGO_PATH,
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Shareable Official Document Card */}
      <div className="bg-[#FAF6EC] border-2 border-[#16587B] rounded-2xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#16587B]/20 pb-6 mb-6">
          <div className="flex items-center gap-4">
            {!logoError ? (
              <img
                src={GAZI_LOGO_PATH}
                alt="Gazi Üniversitesi Arması"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-16 h-16 object-contain shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-[#16587B] text-[#F5EEDD] flex items-center justify-center font-display font-bold text-xl shrink-0">
                GÜ
              </div>
            )}
            <div>
              <div className="text-xs font-semibold text-[#16587B]">
                Resmi Dönem Sonuç Belgesi
              </div>
              <div className="text-sm font-medium text-[#0F2938] mt-0.5">
                {playerName} · {facultyName}
              </div>
              <div className="font-mono-tabular text-xs text-[#456577] mt-1">
                Tamamlanan Süre: Hafta {week} / {maxWeeks}
              </div>
            </div>
          </div>

          <div
            className={`px-4 py-2 rounded-lg border-2 font-mono-tabular text-xs sm:text-sm font-bold tracking-wide -rotate-2 ${
              isGraduation
                ? 'border-[#16587B] text-[#16587B] bg-[#C7DFEC]/35'
                : 'border-[#9E2A2B] text-[#9E2A2B] bg-[#9E2A2B]/8'
            }`}
          >
            {ending.stamp}
          </div>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2938] leading-tight text-balance mb-3">
          {ending.title}
        </h1>
        <p className="text-base sm:text-lg font-semibold text-[#16587B] mb-5">
          {ending.subtitle}
        </p>

        <p className="text-base text-[#0F2938]/90 leading-relaxed mb-6">
          {ending.story}
        </p>

        <blockquote className="bg-[#16587B] text-[#F5EEDD] rounded-xl p-5 font-display italic text-lg sm:text-xl leading-snug mb-8">
          {ending.badgeQuote}
        </blockquote>

        {/* Final 3 Metrics */}
        <div className="grid grid-cols-3 gap-4 border-t border-[#16587B]/15 pt-6">
          <div>
            <span className="block text-xs font-medium text-[#456577]">
              Aura Puanı
            </span>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0F2938] mt-1 block">
              %{Math.max(0, Math.round(stats.aura))}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#456577]">
              Final GANO
            </span>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0F2938] mt-1 block">
              {stats.gpa.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#456577]">
              Kalan Bütçe
            </span>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0F2938] mt-1 block">
              {Math.round(stats.money)} ₺
            </span>
          </div>
        </div>
      </div>

      {/* Share & Replay Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="px-5 py-3 rounded-xl bg-[#16587B] text-[#F5EEDD] font-semibold text-sm hover:bg-[#0E3C55] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Hazırlanıyor...' : 'Sonuç Kartını İndir (PNG)'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="px-5 py-3 rounded-xl bg-[#FAF6EC] border border-[#16587B]/25 text-[#0F2938] font-semibold text-sm hover:bg-[#C7DFEC]/45 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-4 h-4 text-[#16587B]" /> : <Copy className="w-4 h-4 text-[#16587B]" />}
            <span>{copied ? 'Panoya Kopyalandı!' : 'Metni Kopyala'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenGallery}
            className="px-4 py-3 rounded-xl border border-[#16587B]/20 text-[#16587B] font-semibold text-sm hover:bg-[#C7DFEC]/35 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>Sonlar ({unlockedCount}/{totalEndings})</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="px-5 py-3 rounded-xl bg-[#84B3CE] text-[#0F2938] font-bold text-sm hover:bg-[#16587B] hover:text-[#F5EEDD] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Dene</span>
          </button>
        </div>
      </div>
    </section>
  );
}
