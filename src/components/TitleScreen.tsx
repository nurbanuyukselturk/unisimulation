import { useState } from 'react';
import { FACULTIES, scenarios } from '../data/scenarios';
import { FacultyId, FacultyProfile } from '../types/game';
import { ArrowRight, BookOpen } from 'lucide-react';

interface TitleScreenProps {
  playerName: string;
  selectedFacultyId: FacultyId;
  maxWeeks: number;
  unlockedCount: number;
  totalEndings: number;
  onStart: (name: string, faculty: FacultyProfile, weeks: number) => void;
  onOpenEndings: () => void;
}

export const GAZI_LOGO_PATH =
  '/assets/aistudio/781d5720-50b1-4c90-9c4d-77753d2aacb3-gazi_universitesi_logo_en_5617f1fc.png';

export function TitleScreen({
  playerName: initialName,
  selectedFacultyId,
  maxWeeks: initialMaxWeeks,
  unlockedCount,
  totalEndings,
  onStart,
  onOpenEndings,
}: TitleScreenProps) {
  const [name, setName] = useState(initialName);
  const [facultyId, setFacultyId] = useState<FacultyId>(selectedFacultyId);
  const [weeks, setWeeks] = useState<number>(initialMaxWeeks);
  const [logoError, setLogoError] = useState(false);

  const selectedFaculty =
    FACULTIES.find((f) => f.id === facultyId) ?? FACULTIES[0];
  const scenarioCount = Object.keys(scenarios).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(name.trim() || 'Gazi Öğrencisi', selectedFaculty, weeks);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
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
            <div className="text-sm text-[#456577] font-medium">
              <span>Beşevler · Maltepe · Emek</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Üniversite Hayatta Kalma</span>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F2938] leading-[1.1] text-balance mb-5">
            Üniversite Hayatta Kalma Simülatörü
          </h1>

          <p className="text-base sm:text-lg text-[#456577] leading-relaxed max-w-xl mb-8">
            Sabah 08:30 dersleri, son 300 TL ile ay sonunu getirme mücadelesi,
            aşk dramaları, kantin langırt maçları ve 1400 slaytlık vize geceleri.
            Aura Puanını, GANO’nu ve Bütçeni dengede tutup mezun olabilecek misin?
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-[#16587B]/15 pt-6 max-w-xl">
            <div>
              <p className="text-xs font-medium text-[#456577]">Oyun Süresi</p>
              <p className="font-mono-tabular text-xl font-bold text-[#16587B] mt-1">
                {weeks} Hafta
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#456577]">Senaryo Ağı</p>
              <p className="font-mono-tabular text-xl font-bold text-[#16587B] mt-1">
                {scenarioCount} Olay
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#456577]">Keşfedilen Son</p>
              <p className="font-mono-tabular text-xl font-bold text-[#16587B] mt-1">
                {unlockedCount} / {totalEndings}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="h-full bg-[#FAF6EC] border border-[#16587B]/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#16587B]/12 pb-4 mb-6">
                <h2 className="font-display text-2xl font-bold text-[#0F2938]">
                  Öğrenci Kayıt Kartı
                </h2>
                <button
                  type="button"
                  onClick={onOpenEndings}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16587B] hover:text-[#0E3C55] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Sonlar ({unlockedCount}/{totalEndings})</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-semibold text-[#0F2938] mb-2"
                  >
                    Öğrenci Adı
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    maxLength={32}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn: Ali Yılmaz"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#F5EEDD] border border-[#84B3CE] text-[#0F2938] placeholder:text-[#456577]/70 text-sm font-medium focus:outline-none focus:border-[#16587B]"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#0F2938] mb-2">
                    Dönem Modu
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EAE0C8] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setWeeks(14)}
                      className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        weeks === 14
                          ? 'bg-[#FAF6EC] text-[#16587B] shadow-sm'
                          : 'text-[#456577] hover:text-[#0F2938]'
                      }`}
                    >
                      14 Hafta
                    </button>
                    <button
                      type="button"
                      onClick={() => setWeeks(28)}
                      className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        weeks === 28
                          ? 'bg-[#FAF6EC] text-[#16587B] shadow-sm'
                          : 'text-[#456577] hover:text-[#0F2938]'
                      }`}
                    >
                      28 Hafta (Yıl)
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <span className="block text-sm font-semibold text-[#0F2938] mb-2">
                  Fakülte Seçimi
                </span>
                <div className="space-y-2">
                  {FACULTIES.map((fac) => {
                    const active = fac.id === facultyId;
                    return (
                      <button
                        key={fac.id}
                        type="button"
                        onClick={() => setFacultyId(fac.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C7DFEC]/55 border-[#16587B] text-[#0F2938]'
                            : 'bg-[#F5EEDD]/60 border-[#16587B]/15 text-[#0F2938] hover:border-[#84B3CE]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-semibold text-sm">{fac.name}</span>
                          <span className="text-xs text-[#456577] whitespace-nowrap shrink-0">
                            {fac.campus}
                          </span>
                        </div>
                        <p className="text-xs text-[#456577] mt-1 leading-relaxed">
                          {fac.motto}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs font-mono-tabular text-[#16587B]">
                          <span>Aura: %{fac.startingStats.aura}</span>
                          <span aria-hidden="true">·</span>
                          <span>GANO: {fac.startingStats.gpa.toFixed(2)}</span>
                          <span aria-hidden="true">·</span>
                          <span>Bütçe: {fac.startingStats.money} ₺</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-[#16587B] text-[#F5EEDD] font-semibold text-base hover:bg-[#0E3C55] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16587B]"
            >
              <span>Döneme Başla</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
