import { useEffect } from 'react';
import { Choice, HistoryLogItem, ScenarioNode, StatDelta, Stats } from '../types/game';
import { ScenarioIllustration } from './ScenarioIllustration';
import {
  Flame,
  GraduationCap,
  Wallet,
  Volume2,
  VolumeX,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

interface GameBoardProps {
  playerName: string;
  facultyName: string;
  week: number;
  maxWeeks: number;
  stats: Stats;
  scenario: ScenarioNode;
  pendingOutcome: {
    choice: Choice;
    resolvedOutcomeText: string;
    deltas: StatDelta;
  } | null;
  history: HistoryLogItem[];
  muted: boolean;
  onToggleMute: () => void;
  onChoose: (choice: Choice) => void;
  onContinue: () => void;
  onRestart: () => void;
}

function getAuraLabel(val: number): string {
  if (val >= 85) return 'Efsanevi';
  if (val >= 55) return 'Karizmatik';
  if (val >= 25) return 'Sıradan';
  return 'Tehlikede';
}

function getGpaLabel(val: number): string {
  if (val >= 3.2) return 'Onur Adayı';
  if (val >= 2.2) return 'Geçer Durum';
  if (val >= 1.4) return 'Sınırda';
  return 'Büt Alarmı';
}

function getMoneyLabel(val: number): string {
  if (val >= 800) return 'Rahat';
  if (val >= 280) return 'İdare Eder';
  if (val >= 100) return 'Kısıtlı';
  return 'Sıfıra Yakın';
}

function formatDelta(label: string, value?: number, suffix = ''): string | null {
  if (!value) return null;
  const sign = value > 0 ? '+' : '';
  const formatted =
    label === 'GANO' ? `${sign}${value.toFixed(2)}` : `${sign}${Math.round(value)}`;
  return `${formatted}${suffix} ${label}`;
}

export function GameBoard({
  playerName,
  facultyName,
  week,
  maxWeeks,
  stats,
  scenario,
  pendingOutcome,
  history,
  muted,
  onToggleMute,
  onChoose,
  onContinue,
  onRestart,
}: GameBoardProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (pendingOutcome) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onContinue();
        }
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= scenario.choices.length) {
        e.preventDefault();
        onChoose(scenario.choices[num - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingOutcome, scenario.choices, onChoose, onContinue]);

  const auraPct = Math.max(0, Math.min(100, stats.aura));
  const gpaPct = Math.max(0, Math.min(100, (stats.gpa / 4) * 100));
  const moneyPct = Math.max(0, Math.min(100, (stats.money / 1200) * 100));

  const progressRatio = week / maxWeeks;
  const weekLabel =
    progressRatio <= 0.3
      ? 'Ders Ekle-Bırak & İlk Haftalar'
      : progressRatio <= 0.6
      ? 'Vize Haftası Kaosu'
      : progressRatio <= 0.85
      ? 'Proje & Ay Sonu Mücadelesi'
      : 'Final & Mezuniyet Düzlüğü';

  const deltaTags = pendingOutcome
    ? [
        formatDelta('Aura', pendingOutcome.deltas.aura, '%'),
        formatDelta('GANO', pendingOutcome.deltas.gpa),
        formatDelta('Bütçe', pendingOutcome.deltas.money, ' ₺'),
      ].filter((x): x is string => Boolean(x))
    : [];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Compact HUD Bar */}
      <div className="bg-[#FAF6EC] border border-[#16587B]/20 rounded-2xl p-4 sm:p-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#16587B]/12">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#456577]">
              <span>{playerName}</span>
              <span aria-hidden="true">·</span>
              <span>{facultyName}</span>
            </div>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="font-mono-tabular text-lg font-bold text-[#16587B]">
                Hafta {week} / {maxWeeks}
              </span>
              <span className="text-sm font-medium text-[#0F2938]">{weekLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
              className="p-2.5 rounded-lg border border-[#16587B]/20 text-[#16587B] hover:bg-[#C7DFEC]/40 transition-colors cursor-pointer"
              title={muted ? 'Sesi Aç' : 'Sesi Kapat'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onRestart}
              aria-label="Dönemi baştan başlat"
              className="px-3 py-2 rounded-lg border border-[#16587B]/20 text-xs font-semibold text-[#16587B] hover:bg-[#C7DFEC]/40 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Baştan Al</span>
            </button>
          </div>
        </div>

        {/* 3 Resource Meters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {/* Aura */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2938]">
                <Flame className="w-4 h-4 text-[#16587B]" />
                <span>Aura Puanı</span>
              </span>
              <span className="font-mono-tabular font-bold text-[#16587B]">
                %{Math.round(stats.aura)} · {getAuraLabel(stats.aura)}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#EAE0C8] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  stats.aura <= 25 ? 'bg-[#9E2A2B]' : 'bg-[#16587B]'
                }`}
                style={{ width: `${auraPct}%` }}
              />
            </div>
          </div>

          {/* GPA */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2938]">
                <GraduationCap className="w-4 h-4 text-[#16587B]" />
                <span>Not Ortalaması</span>
              </span>
              <span className="font-mono-tabular font-bold text-[#16587B]">
                {stats.gpa.toFixed(2)} · {getGpaLabel(stats.gpa)}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#EAE0C8] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  stats.gpa < 1.5 ? 'bg-[#9E2A2B]' : 'bg-[#84B3CE]'
                }`}
                style={{ width: `${gpaPct}%` }}
              />
            </div>
          </div>

          {/* Money */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2938]">
                <Wallet className="w-4 h-4 text-[#16587B]" />
                <span>Bütçe</span>
              </span>
              <span className="font-mono-tabular font-bold text-[#16587B]">
                {Math.round(stats.money)} ₺ · {getMoneyLabel(stats.money)}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#EAE0C8] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  stats.money <= 100 ? 'bg-[#9E2A2B]' : 'bg-[#16587B]'
                }`}
                style={{ width: `${moneyPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Focal Card + Side Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-[#FAF6EC] border border-[#16587B]/25 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#16587B] mb-2">
                <span>{scenario.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#456577]">{scenario.location}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2938] leading-snug text-balance">
                {scenario.title}
              </h2>
            </div>
            <ScenarioIllustration type={scenario.illustration} />
          </div>

          <p className="text-base text-[#0F2938]/90 leading-relaxed mb-7">
            {scenario.description}
          </p>

          {!pendingOutcome ? (
            <div className="space-y-3" role="group" aria-label="Karar seçenekleri">
              {scenario.choices.map((choice, idx) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => onChoose(choice)}
                  className="w-full text-left p-4 rounded-xl bg-[#F5EEDD] border border-[#16587B]/20 hover:border-[#16587B] hover:bg-[#C7DFEC]/45 transition-all flex items-start gap-3.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16587B]"
                >
                  <span className="font-mono-tabular text-xs font-bold w-6 h-6 rounded-md bg-[#16587B] text-[#F5EEDD] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#0F2938] group-hover:text-[#0E3C55] leading-snug">
                    {choice.text}
                  </span>
                </button>
              ))}
              <p className="text-xs text-[#456577] pt-1">
                İpucu: Klavyeden 1–{scenario.choices.length} tuşlarıyla hızlı seçim yapabilirsin.
              </p>
            </div>
          ) : (
            <div className="pt-5 border-t border-[#16587B]/15">
              <div className="text-xs font-semibold text-[#16587B] mb-2">
                Karar Sonucu · {pendingOutcome.choice.text}
              </div>
              <p className="text-base font-medium text-[#0F2938] leading-relaxed mb-4">
                {pendingOutcome.resolvedOutcomeText}
              </p>

              {deltaTags.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular font-bold text-[#16587B] mb-6">
                  {deltaTags.map((tag, i) => (
                    <span key={tag}>
                      {tag}
                      {i < deltaTags.length - 1 && (
                        <span className="ml-3 text-[#84B3CE]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={onContinue}
                className="px-6 py-3 rounded-xl bg-[#16587B] text-[#F5EEDD] font-semibold text-sm sm:text-base hover:bg-[#0E3C55] transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16587B]"
              >
                <span>Devam Et</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Recent Decision Log */}
        <aside className="lg:col-span-4 px-1">
          <h3 className="font-display text-lg font-bold text-[#0F2938] mb-3">
            Dönem Günlüğü
          </h3>
          {history.length === 0 ? (
            <p className="text-sm text-[#456577] leading-relaxed">
              Henüz bir karar vermedin. İlk adımını attığında dönem kayıtların burada görünecek.
            </p>
          ) : (
            <div className="divide-y divide-[#16587B]/12">
              {history.slice(0, 5).map((item, idx) => (
                <div key={`${item.week}-${idx}`} className="py-3 first:pt-0">
                  <div className="flex items-center gap-2 text-xs text-[#456577]">
                    <span className="font-mono-tabular font-bold text-[#16587B]">
                      H{item.week}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.scenarioTitle}</span>
                  </div>
                  <p className="text-xs font-medium text-[#0F2938] mt-1 leading-relaxed">
                    {item.outcome}
                  </p>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
