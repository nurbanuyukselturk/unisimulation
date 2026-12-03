import { useCallback, useEffect, useState } from 'react';
import { ENDINGS, FACULTIES, scenarios } from './data/scenarios';
import {
  Choice,
  Ending,
  FacultyProfile,
  GameScreen,
  HistoryLogItem,
  SemesterPhase,
  StatDelta,
  Stats,
} from './types/game';
import { Header } from './components/Header';
import { TitleScreen } from './components/TitleScreen';
import { GameBoard } from './components/GameBoard';
import { EndingScreen } from './components/EndingScreen';
import { EndingsGallery } from './components/EndingsGallery';
import { HowToPlay } from './components/HowToPlay';
import { playTone } from './utils/sound';

const DEFAULT_MAX_WEEKS = 14;
const STORAGE_KEY = 'gazi_hayatta_kalma_unlocked_v2';

const ENTRY_SCENARIO_IDS = [
  'yoklama_tribi',
  'sabah_0830_baslangic',
  'amfi_savaslari',
  'son_300_tl',
];

function getPhaseForWeek(week: number, maxWeeks: number): SemesterPhase {
  const ratio = week / maxWeeks;
  if (ratio <= 0.3) return 'early';
  if (ratio <= 0.6) return 'midterm';
  if (ratio <= 0.85) return 'late';
  return 'final';
}

function clampStats(next: Stats): Stats {
  return {
    aura: Math.max(0, Math.min(100, next.aura)),
    gpa: Math.max(0, Math.min(4, Number(next.gpa.toFixed(2)))),
    money: Math.round(next.money),
  };
}

function checkThresholdEnding(stats: Stats): string | null {
  if (stats.aura <= 0) return 'AURA_SIFIRLANDI';
  if (stats.money <= 0) return 'CUZDAN_IFLAS';
  if (stats.gpa < 0.5) return 'GANO_COKUSU';
  if (stats.aura >= 100) return 'AURA_TANRISI_OLDU';
  return null;
}

function resolveGraduationEnding(stats: Stats): string {
  if (stats.gpa >= 3.2 && stats.aura >= 50 && stats.money >= 200) {
    return 'MEZUNIYET_ONUR';
  }
  if (stats.money >= 900) {
    return 'MEZUNIYET_ZENGIN_GIRISIMCI';
  }
  if (stats.gpa < 2.15) {
    return 'MEZUNIYET_UCUNDAN_KIL_PAYI';
  }
  return 'MEZUNIYET_HAYATTA_KALAN';
}

function pickNextPoolScenario(
  week: number,
  maxWeeks: number,
  visitedIds: string[]
): string {
  const visited = new Set(visitedIds);
  if (week >= maxWeeks && !visited.has('mezuniyet_son_duzluk')) {
    return 'mezuniyet_son_duzluk';
  }

  const targetPhase = getPhaseForWeek(week, maxWeeks);
  const allNodes = Object.values(scenarios).filter(
    (s) => s.id !== 'mezuniyet_son_duzluk'
  );

  const phaseMatches = allNodes.filter(
    (s) => !visited.has(s.id) && s.phase === targetPhase
  );
  if (phaseMatches.length > 0) {
    return phaseMatches[Math.floor(Math.random() * phaseMatches.length)].id;
  }

  const anyMatches = allNodes.filter(
    (s) => !visited.has(s.id) && s.phase === 'any'
  );
  if (anyMatches.length > 0) {
    return anyMatches[Math.floor(Math.random() * anyMatches.length)].id;
  }

  const remaining = allNodes.filter((s) => !visited.has(s.id));
  if (remaining.length > 0) {
    return remaining[Math.floor(Math.random() * remaining.length)].id;
  }

  return 'mezuniyet_son_duzluk';
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [playerName, setPlayerName] = useState('Gazi Öğrencisi');
  const [faculty, setFaculty] = useState<FacultyProfile>(FACULTIES[0]);
  const [maxWeeks, setMaxWeeks] = useState(DEFAULT_MAX_WEEKS);
  const [week, setWeek] = useState(1);
  const [stats, setStats] = useState<Stats>(FACULTIES[0].startingStats);
  const [currentScenarioId, setCurrentScenarioId] = useState<string>('yoklama_tribi');
  const [visitedIds, setVisitedIds] = useState<string[]>(['yoklama_tribi']);
  const [pendingOutcome, setPendingOutcome] = useState<{
    choice: Choice;
    resolvedOutcomeText: string;
    deltas: StatDelta;
    triggeredEndingId: string | null;
    overrideNextId?: string;
  } | null>(null);
  const [activeEnding, setActiveEnding] = useState<Ending | null>(null);
  const [history, setHistory] = useState<HistoryLogItem[]>([]);
  const [muted, setMuted] = useState(false);
  const [runCount, setRunCount] = useState(0);

  const [unlockedEndings, setUnlockedEndings] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedEndings));
    } catch {
      // Ignore storage quota errors
    }
  }, [unlockedEndings]);

  const unlockEnding = useCallback((endingId: string) => {
    setUnlockedEndings((prev) =>
      prev.includes(endingId) ? prev : [...prev, endingId]
    );
  }, []);

  const startNewRun = useCallback(
    (name: string, selectedFaculty: FacultyProfile, chosenWeeks = maxWeeks) => {
      playTone('click', muted);
      const starterId =
        runCount === 0
          ? 'yoklama_tribi'
          : ENTRY_SCENARIO_IDS[runCount % ENTRY_SCENARIO_IDS.length];

      setPlayerName(name);
      setFaculty(selectedFaculty);
      setMaxWeeks(chosenWeeks);
      setWeek(1);
      setStats({ ...selectedFaculty.startingStats });
      setCurrentScenarioId(starterId);
      setVisitedIds([starterId]);
      setPendingOutcome(null);
      setActiveEnding(null);
      setHistory([]);
      setRunCount((c) => c + 1);
      setScreen('PLAYING');
    },
    [muted, runCount, maxWeeks]
  );

  const handleChoose = useCallback(
    (choice: Choice) => {
      if (pendingOutcome) return;

      let resolvedOutcomeText = choice.outcome;
      let deltaAura = choice.effects.aura ?? 0;
      let deltaGpa = choice.effects.gpa ?? 0;
      let deltaMoney = choice.effects.money ?? 0;
      let explicitEndingId = choice.endingId ?? null;
      let overrideNextId = choice.nextId;

      if (choice.chance) {
        const rolledSuccess = Math.random() < choice.chance.probability;
        if (rolledSuccess) {
          resolvedOutcomeText = choice.chance.successOutcome;
          deltaAura = choice.chance.successEffects.aura ?? deltaAura;
          deltaGpa = choice.chance.successEffects.gpa ?? deltaGpa;
          deltaMoney = choice.chance.successEffects.money ?? deltaMoney;
          if (choice.chance.successNextId) {
            overrideNextId = choice.chance.successNextId;
          }
        } else {
          resolvedOutcomeText = choice.chance.failOutcome;
          deltaAura = choice.chance.failEffects.aura ?? deltaAura;
          deltaGpa = choice.chance.failEffects.gpa ?? deltaGpa;
          deltaMoney = choice.chance.failEffects.money ?? deltaMoney;
          if (choice.chance.failEndingId) {
            explicitEndingId = choice.chance.failEndingId;
          }
          if (choice.chance.failNextId) {
            overrideNextId = choice.chance.failNextId;
          }
        }
      }

      const appliedDeltas: StatDelta = {
        aura: deltaAura,
        gpa: deltaGpa,
        money: deltaMoney,
      };

      const rawNext: Stats = {
        aura: stats.aura + deltaAura,
        gpa: stats.gpa + deltaGpa,
        money: stats.money + deltaMoney,
      };
      const clamped = clampStats(rawNext);
      setStats(clamped);

      const thresholdEndingId = checkThresholdEnding(clamped);
      const triggeredEndingId = explicitEndingId ?? thresholdEndingId;

      if (triggeredEndingId) {
        const target = ENDINGS[triggeredEndingId];
        playTone(
          target?.type === 'graduation' ? 'ending_good' : 'ending_bad',
          muted
        );
      } else if (deltaAura + deltaGpa * 30 + deltaMoney / 40 >= 0) {
        playTone('positive', muted);
      } else {
        playTone('negative', muted);
      }

      const currentNode = scenarios[currentScenarioId];
      setHistory((prev) => [
        {
          week,
          scenarioTitle: currentNode.title,
          choiceText: choice.text,
          outcome: resolvedOutcomeText,
          effects: appliedDeltas,
        },
        ...prev,
      ]);

      setPendingOutcome({
        choice,
        resolvedOutcomeText,
        deltas: appliedDeltas,
        triggeredEndingId,
        overrideNextId,
      });
    },
    [pendingOutcome, stats, currentScenarioId, week, muted]
  );

  const handleContinue = useCallback(() => {
    if (!pendingOutcome) return;
    playTone('click', muted);

    const { choice, triggeredEndingId, overrideNextId } = pendingOutcome;
    setPendingOutcome(null);

    if (triggeredEndingId && ENDINGS[triggeredEndingId]) {
      unlockEnding(triggeredEndingId);
      setActiveEnding(ENDINGS[triggeredEndingId]);
      setScreen('GAME_OVER');
      return;
    }

    const shouldAdvanceWeek = choice.advancesWeek !== false;
    const nextWeek = shouldAdvanceWeek ? week + 1 : week;

    if (nextWeek > maxWeeks) {
      const gradId = resolveGraduationEnding(stats);
      unlockEnding(gradId);
      playTone('ending_good', muted);
      setActiveEnding(ENDINGS[gradId]);
      setScreen('GAME_OVER');
      return;
    }

    setWeek(nextWeek);

    let nextId: string;
    if (overrideNextId && scenarios[overrideNextId]) {
      nextId = overrideNextId;
    } else {
      nextId = pickNextPoolScenario(nextWeek, maxWeeks, visitedIds);
    }

    setCurrentScenarioId(nextId);
    setVisitedIds((prev) => (prev.includes(nextId) ? prev : [...prev, nextId]));
  }, [pendingOutcome, muted, week, maxWeeks, stats, visitedIds, unlockEnding]);

  const currentScenario =
    scenarios[currentScenarioId] ?? scenarios.yoklama_tribi;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EEDD] text-[#0F2938]">
      <Header
        currentScreen={screen}
        onNavigate={(target) => {
          playTone('click', muted);
          setScreen(target);
        }}
        onNewGame={() => startNewRun(playerName, faculty, maxWeeks)}
      />

      <main className="flex-1">
        {screen === 'TITLE_MENU' && (
          <TitleScreen
            playerName={playerName}
            selectedFacultyId={faculty.id}
            maxWeeks={maxWeeks}
            unlockedCount={unlockedEndings.length}
            totalEndings={Object.keys(ENDINGS).length}
            onStart={startNewRun}
            onOpenEndings={() => setScreen('ENDINGS_GALLERY')}
          />
        )}

        {screen === 'PLAYING' && (
          <GameBoard
            playerName={playerName}
            facultyName={faculty.name}
            week={week}
            maxWeeks={maxWeeks}
            stats={stats}
            scenario={currentScenario}
            pendingOutcome={
              pendingOutcome
                ? {
                    choice: pendingOutcome.choice,
                    resolvedOutcomeText: pendingOutcome.resolvedOutcomeText,
                    deltas: pendingOutcome.deltas,
                  }
                : null
            }
            history={history}
            muted={muted}
            onToggleMute={() => setMuted((m) => !m)}
            onChoose={handleChoose}
            onContinue={handleContinue}
            onRestart={() => startNewRun(playerName, faculty, maxWeeks)}
          />
        )}

        {screen === 'GAME_OVER' && activeEnding && (
          <EndingScreen
            playerName={playerName}
            facultyName={faculty.name}
            week={week}
            maxWeeks={maxWeeks}
            stats={stats}
            ending={activeEnding}
            unlockedCount={unlockedEndings.length}
            totalEndings={Object.keys(ENDINGS).length}
            onRestart={() => startNewRun(playerName, faculty, maxWeeks)}
            onOpenGallery={() => setScreen('ENDINGS_GALLERY')}
          />
        )}

        {screen === 'ENDINGS_GALLERY' && (
          <EndingsGallery
            unlockedIds={unlockedEndings}
            onBack={() =>
              setScreen(activeEnding ? 'GAME_OVER' : 'TITLE_MENU')
            }
          />
        )}

        {screen === 'HOW_TO_PLAY' && (
          <HowToPlay
            onBack={() => setScreen('TITLE_MENU')}
          />
        )}
      </main>

      <footer className="border-t border-[#16587B]/12 py-5 px-4 sm:px-6 text-center text-xs text-[#456577]">
        Üniversite Hayatta Kalma Simülatörü · Tüm olaylar tarayıcı içinde dallanan senaryo ağında çalışır.
      </footer>
    </div>
  );
}
