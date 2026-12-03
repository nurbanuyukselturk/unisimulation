export interface Stats {
  aura: number; // 0 - 100
  gpa: number; // 0.00 - 4.00
  money: number; // TL
}

export type FacultyId = 'muhendislik' | 'iibf' | 'egitim' | 'tip' | 'iletisim';

export interface FacultyProfile {
  id: FacultyId;
  name: string;
  campus: string;
  motto: string;
  startingStats: Stats;
}

export type ScenarioCategory =
  | 'Sabah 08:30'
  | 'Vize & Final'
  | 'Öğrenci Ekonomisi'
  | 'Kampüs Kaosu'
  | 'Öğrenci İşleri'
  | 'Aşk & Kantin';

export type IllustrationKey =
  | 'alarm'
  | 'exam'
  | 'wallet'
  | 'coffee'
  | 'bus'
  | 'dorm'
  | 'bureaucracy'
  | 'laptop'
  | 'canteen'
  | 'diploma';

export interface StatDelta {
  aura?: number;
  gpa?: number;
  money?: number;
}

export interface ChanceOutcome {
  probability: number; // 0.0 - 1.0 chance of triggering the success branch
  successOutcome: string;
  successEffects: StatDelta;
  successNextId?: string;
  failOutcome: string;
  failEffects: StatDelta;
  failEndingId?: string;
  failNextId?: string;
}

export interface Choice {
  id: string;
  text: string;
  outcome: string;
  effects: StatDelta;
  chance?: ChanceOutcome;
  nextId?: string;
  advancesWeek?: boolean;
  endingId?: string;
}

export type SemesterPhase = 'early' | 'midterm' | 'late' | 'final' | 'any';

export interface ScenarioNode {
  id: string;
  title: string;
  location: string;
  category: ScenarioCategory;
  phase: SemesterPhase;
  illustration: IllustrationKey;
  description: string;
  choices: Choice[];
}

export type EndingType = 'disaster' | 'absurd' | 'graduation';

export interface Ending {
  id: string;
  title: string;
  stamp: string;
  type: EndingType;
  subtitle: string;
  story: string;
  badgeQuote: string;
  hint: string;
}

export interface HistoryLogItem {
  week: number;
  scenarioTitle: string;
  choiceText: string;
  outcome: string;
  effects: StatDelta;
}

export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER' | 'ENDINGS_GALLERY' | 'HOW_TO_PLAY';
