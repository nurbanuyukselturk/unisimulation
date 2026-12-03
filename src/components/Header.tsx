import { GameScreen } from '../types/game';

interface HeaderProps {
  currentScreen: GameScreen;
  onNavigate: (screen: GameScreen) => void;
  onNewGame: () => void;
}

export function Header({ currentScreen, onNavigate, onNewGame }: HeaderProps) {
  const navItems: { id: GameScreen; label: string }[] = [
    { id: 'TITLE_MENU', label: 'Simülasyon' },
    { id: 'ENDINGS_GALLERY', label: 'Sonlar Koleksiyonu' },
    { id: 'HOW_TO_PLAY', label: 'Nasıl Oynanır' },
  ];

  const activeTab: GameScreen =
    currentScreen === 'PLAYING' || currentScreen === 'GAME_OVER'
      ? 'TITLE_MENU'
      : currentScreen;

  return (
    <header className="border-b border-[#16587B]/15 bg-[#F5EEDD]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('TITLE_MENU')}
          className="font-display text-xl font-bold tracking-tight text-[#16587B] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0E3C55] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16587B]"
        >
          Gazi Hayatta Kalma
        </button>

        <nav className="hidden md:flex items-center gap-6" aria-label="Ana gezinme">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16587B] ${
                  isActive
                    ? 'border-[#16587B] text-[#0F2938]'
                    : 'border-transparent text-[#456577] hover:text-[#0F2938] hover:border-[#84B3CE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onNewGame}
            className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#16587B] text-[#F5EEDD] hover:bg-[#0E3C55] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16587B]"
          >
            Yeni Dönem
          </button>
        </div>
      </div>

      <div className="md:hidden border-t border-[#16587B]/10 px-4 py-2 flex items-center justify-center gap-5">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-0.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                isActive
                  ? 'border-[#16587B] text-[#0F2938]'
                  : 'border-transparent text-[#456577]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
