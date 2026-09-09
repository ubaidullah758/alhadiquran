import React, { useState, useEffect } from 'react';
import {
  ISLAMIC_GAMES_DATA,
  FLIP_CARD_DECKS,
  MEMORY_CARD_THEMES,
  FIVE_PILLARS_DATA,
  SALAH_STEPS_DATA,
  WUDU_STEPS_DATA,
  QURAN_AYAH_PUZZLE_DATA,
  RAMADAN_ADVENTURE_DATA,
  DUA_MATCH_DATA
} from '../data/gamesData';
import { playAudioEffect } from '../utils/soundEffects';
import {
  ArrowLeft,
  RefreshCw,
  Trophy,
  CheckCircle,
  XCircle,
  Star,
  Sparkles,
  ArrowRight,
  ArrowLeft as ArrowLeftIcon,
  RotateCw,
  Shuffle,
  Volume2,
  VolumeX,
  Layers,
  Timer,
  Award,
  Check,
  Heart,
  Smile,
  Droplets,
  BookOpen,
  Moon
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface KidsGamesPageProps {
  initialGameId?: string;
  onNavigate: (path: string) => void;
}

export const KidsGamesPage: React.FC<KidsGamesPageProps> = ({
  initialGameId = 'flip-cards-study',
  onNavigate
}) => {
  const [selectedGameId, setSelectedGameId] = useState<string>(initialGameId);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const currentGame = ISLAMIC_GAMES_DATA.find((g) => g.id === selectedGameId) || ISLAMIC_GAMES_DATA[0];

  const playSound = (type: 'flip' | 'match' | 'win' | 'click' | 'shuffle' | 'ding') => {
    if (soundEnabled) {
      playAudioEffect(type);
    }
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      playSound('win');
    } catch {
      // fallback
    }
  };

  // ==========================================
  // GAME 1: 3D FLIP STUDY CARDS STATE
  // ==========================================
  const [selectedDeckKey, setSelectedDeckKey] = useState<string>('arabic-alphabet');
  const activeDeck = FLIP_CARD_DECKS[selectedDeckKey] || FLIP_CARD_DECKS['arabic-alphabet'];
  const [activeDeckCards, setActiveDeckCards] = useState(() => activeDeck.cards);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [masteredCardIds, setMasteredCardIds] = useState<string[]>([]);

  useEffect(() => {
    setActiveDeckCards(activeDeck.cards);
    setCurrentCardIndex(0);
    setIsCardFlipped(false);
  }, [selectedDeckKey]);

  const handleFlipStudyCard = () => {
    playSound('flip');
    setIsCardFlipped(prev => !prev);
  };

  const handleNextStudyCard = () => {
    playSound('click');
    setIsCardFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev + 1) % activeDeckCards.length);
    }, 150);
  };

  const handlePrevStudyCard = () => {
    playSound('click');
    setIsCardFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev - 1 + activeDeckCards.length) % activeDeckCards.length);
    }, 150);
  };

  const handleShuffleDeck = () => {
    playSound('shuffle');
    setIsCardFlipped(false);
    setTimeout(() => {
      setActiveDeckCards([...activeDeckCards].sort(() => Math.random() - 0.5));
      setCurrentCardIndex(0);
    }, 150);
  };

  const toggleMasteredCard = (cardId: string) => {
    playSound('ding');
    setMasteredCardIds(prev =>
      prev.includes(cardId) ? prev.filter(id => id !== cardId) : [...prev, cardId]
    );
  };

  const speakArabicText = (text: string) => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ar-SA';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      } catch {
        playSound('ding');
      }
    } else {
      playSound('ding');
    }
  };

  const currentStudyCard = activeDeckCards[currentCardIndex] || activeDeckCards[0];
  const isCurrentMastered = masteredCardIds.includes(currentStudyCard?.id);

  // ==========================================
  // GAME 2: 3D MEMORY CARD FLIP MATCH STATE
  // ==========================================
  type MemoryThemeKey = 'symbols' | 'animals' | 'gooddeeds';
  const [memoryTheme, setMemoryTheme] = useState<MemoryThemeKey>('symbols');
  const [memoryPairCount, setMemoryPairCount] = useState<number>(6); // 4, 6, 8
  
  interface MemoryTile {
    uniqueId: number;
    matchKey: string;
    name: string;
    emoji: string;
    tag: string;
  }

  const [memoryTiles, setMemoryTiles] = useState<MemoryTile[]>([]);
  const [flippedTileIndices, setFlippedTileIndices] = useState<number[]>([]);
  const [matchedTileKeys, setMatchedTileKeys] = useState<string[]>([]);
  const [movesCount, setMovesCount] = useState(0);
  const [memoryTimer, setMemoryTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const initMemoryGame = () => {
    const rawItems = MEMORY_CARD_THEMES[memoryTheme] || MEMORY_CARD_THEMES.symbols;
    const selected = rawItems.slice(0, memoryPairCount);
    const deck: MemoryTile[] = [];
    selected.forEach((item, idx) => {
      deck.push({
        uniqueId: idx * 2,
        matchKey: item.id,
        name: item.name,
        emoji: item.emoji,
        tag: item.tag
      });
      deck.push({
        uniqueId: idx * 2 + 1,
        matchKey: item.id,
        name: item.name,
        emoji: item.emoji,
        tag: item.tag
      });
    });
    setMemoryTiles(deck.sort(() => Math.random() - 0.5));
    setFlippedTileIndices([]);
    setMatchedTileKeys([]);
    setMovesCount(0);
    setMemoryTimer(0);
    setIsTimerRunning(false);
  };

  useEffect(() => {
    initMemoryGame();
  }, [memoryTheme, memoryPairCount]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && matchedTileKeys.length < memoryPairCount) {
      interval = setInterval(() => {
        setMemoryTimer(t => t + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, matchedTileKeys.length, memoryPairCount]);

  const handleTileClick = (index: number) => {
    if (!isTimerRunning) setIsTimerRunning(true);
    if (flippedTileIndices.length === 2 || flippedTileIndices.includes(index)) return;
    const clickedTile = memoryTiles[index];
    if (matchedTileKeys.includes(clickedTile.matchKey)) return;

    playSound('flip');
    const newFlipped = [...flippedTileIndices, index];
    setFlippedTileIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMovesCount(m => m + 1);
      const firstTile = memoryTiles[newFlipped[0]];
      const secondTile = memoryTiles[newFlipped[1]];

      if (firstTile.matchKey === secondTile.matchKey) {
        playSound('match');
        setMatchedTileKeys(prev => {
          const updated = [...prev, firstTile.matchKey];
          if (updated.length === memoryPairCount) {
            setIsTimerRunning(false);
            setTimeout(() => {
              triggerCelebration();
            }, 300);
          }
          return updated;
        });
        setFlippedTileIndices([]);
      } else {
        setTimeout(() => {
          setFlippedTileIndices([]);
        }, 900);
      }
    }
  };

  // ==========================================
  // GAME 3: SALAH STEPS ORDER STATE
  // ==========================================
  const [salahSteps, setSalahSteps] = useState(() =>
    [...SALAH_STEPS_DATA].sort(() => Math.random() - 0.5)
  );
  const [salahSolved, setSalahSolved] = useState(false);

  const moveSalah = (fromIdx: number, toIdx: number) => {
    playSound('click');
    const updated = [...salahSteps];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setSalahSteps(updated);

    const isCorrect = updated.every((s, idx) => s.step === idx + 1);
    if (isCorrect) {
      setSalahSolved(true);
      triggerCelebration();
    }
  };

  // ==========================================
  // GAME 4: 5 PILLARS TOWER STATE
  // ==========================================
  const [pillars, setPillars] = useState(() =>
    [...FIVE_PILLARS_DATA].sort(() => Math.random() - 0.5)
  );
  const [pillarSolved, setPillarSolved] = useState(false);

  const movePillar = (fromIdx: number, toIdx: number) => {
    playSound('click');
    const updated = [...pillars];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setPillars(updated);

    const isCorrect = updated.every((p, idx) => p.order === idx + 1);
    if (isCorrect) {
      setPillarSolved(true);
      triggerCelebration();
    }
  };

  // ==========================================
  // GAME 5: DAILY DUA MATCHER STATE
  // ==========================================
  const [duaItems, setDuaItems] = useState(() => DUA_MATCH_DATA);
  const [selectedDuaIdx, setSelectedDuaIdx] = useState<number | null>(null);
  const [matchedDuaPairs, setMatchedDuaPairs] = useState<number[]>([]);

  // ==========================================
  // GAME 6: ISLAMIC MANNERS SCENARIOS STATE
  // ==========================================
  const mannersScenarios = [
    {
      id: 1,
      title: 'The Spilled Milk at Breakfast',
      prompt: 'Your younger sister accidentally knocks over her cup of milk and starts to cry because she is scared. What is the Sunnah response?',
      options: [
        { text: 'Smile, comfort her warmly, say "Qadrullah", and help wipe the table together.', correct: true, feedback: 'MashaAllah! Prophet Muhammad (ﷺ) said: "He is not one of us who does not show mercy to our young ones."' },
        { text: 'Yell at her loudly and tell parents to scold her.', correct: false, feedback: 'Anger and shouting is discouraged in Islam. Gentleness adorns everything.' },
        { text: 'Laugh at her clumsiness and walk away.', correct: false, feedback: 'Mocking others is against Islamic Akhlaq. We always lift each other up!' }
      ]
    },
    {
      id: 2,
      title: 'Video Game vs Parents Call',
      prompt: 'You are just 1 minute away from finishing a high-score video game level when your mother calls your name from the kitchen.',
      options: [
        { text: 'Pause the game immediately, answer with a cheerful "Labbaik ya Ummi!", and run to help.', correct: true, feedback: 'SubhanAllah! Birr al-Walidayn (kindness to parents) is among the beloved deeds to Allah.' },
        { text: 'Pretend you did not hear her until the game is over.', correct: false, feedback: 'Ignoring parents hurts their hearts. Delaying obedience causes loss of blessing.' },
        { text: 'Complain loudly that you are busy playing.', correct: false, feedback: 'Allah commanded us in the Quran not even to say "Uff" (sigh of impatience) to parents.' }
      ]
    },
    {
      id: 3,
      title: 'The Extra Chocolate Bar',
      prompt: 'You have two delicious chocolate snacks and your friend at school did not bring any lunch today.',
      options: [
        { text: 'Happily give your friend the bigger piece with Bismillah and a sincere smile.', correct: true, feedback: 'Allahu Akbar! The Prophet (ﷺ) said: "None of you truly believes until he loves for his brother what he loves for himself."' },
        { text: 'Hide your food so you do not have to share.', correct: false, feedback: 'Miserliness is not part of a believer\'s character. Sharing brings barakah.' },
        { text: 'Offer it only if they give you money for it.', correct: false, feedback: 'Kindness to a friend in need should be for the sake of Allah without expecting worldly return.' }
      ]
    }
  ];
  const [mannerIndex, setMannerIndex] = useState(0);
  const [mannerSelectedOption, setMannerSelectedOption] = useState<number | null>(null);

  // ==========================================
  // GAME 7: QURAN VOCABULARY MATCH STATE
  // ==========================================
  const vocabCards = [
    { arabic: 'جَنَّة', translit: 'Jannah', correct: 'Paradise / Beautiful Garden', options: ['Fire', 'Paradise / Beautiful Garden', 'Mountain', 'River'] },
    { arabic: 'نُور', translit: 'Noor', correct: 'Divine Light', options: ['Darkness', 'Book', 'Divine Light', 'Wind'] },
    { arabic: 'صَبْر', translit: 'Sabr', correct: 'Beautiful Patience', options: ['Beautiful Patience', 'Anger', 'Charity', 'Fasting'] },
    { arabic: 'كِتَاب', translit: 'Kitab', correct: 'Holy Book / Scripture', options: ['House', 'Pen', 'Holy Book / Scripture', 'Tree'] },
    { arabic: 'رَحْمَة', translit: 'Rahmah', correct: 'Compassion & Mercy', options: ['Power', 'Compassion & Mercy', 'Night', 'Sun'] }
  ];
  const [vocabIndex, setVocabIndex] = useState(0);
  const [vocabScore, setVocabScore] = useState(0);
  const [vocabSelectedOpt, setVocabSelectedOpt] = useState<string | null>(null);

  // ==========================================
  // GAME 8: KIDS FAST QUIZ STATE
  // ==========================================
  const quizQuestions = [
    { q: 'Who was the first Prophet of Allah created from clay?', options: ['Prophet Adam (AS)', 'Prophet Nuh (AS)', 'Prophet Ibrahim (AS)', 'Prophet Musa (AS)'], answer: 'Prophet Adam (AS)' },
    { q: 'Which holy book was revealed to Prophet Muhammad (ﷺ)?', options: ['The Holy Quran', 'The Tawrat', 'The Zabur', 'The Injeel'], answer: 'The Holy Quran' },
    { q: 'In which holy city is the sacred Kaaba located?', options: ['Makkah Mukarramah', 'Madinah Munawwarah', 'Al-Quds', 'Cairo'], answer: 'Makkah Mukarramah' },
    { q: 'How many daily obligatory prayers (Salah) do we offer?', options: ['5 Prayers', '3 Prayers', '7 Prayers', '4 Prayers'], answer: '5 Prayers' },
    { q: 'Which blessed angel brought revelations from Allah to the Prophets?', options: ['Angel Jibreel (Gabriel)', 'Angel Mika\'eel', 'Angel Israfeel', 'Angel of Death'], answer: 'Angel Jibreel (Gabriel)' }
  ];
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSelectedOpt, setQuizSelectedOpt] = useState<string | null>(null);

  // ==========================================
  // GAME 9: WUDU STEPS SEQUENCE STATE
  // ==========================================
  const [wuduSteps, setWuduSteps] = useState(() =>
    [...WUDU_STEPS_DATA].sort(() => Math.random() - 0.5)
  );
  const [wuduSolved, setWuduSolved] = useState(false);

  const moveWudu = (fromIdx: number, toIdx: number) => {
    playSound('click');
    const updated = [...wuduSteps];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setWuduSteps(updated);

    const isCorrect = updated.every((s, idx) => s.step === idx + 1);
    if (isCorrect) {
      setWuduSolved(true);
      triggerCelebration();
    }
  };

  // ==========================================
  // GAME 10: QURAN AYAH PUZZLE STATE
  // ==========================================
  const [selectedPuzzleIdx, setSelectedPuzzleIdx] = useState(0);
  const currentPuzzle = QURAN_AYAH_PUZZLE_DATA[selectedPuzzleIdx] || QURAN_AYAH_PUZZLE_DATA[0];
  const [ayahOrder, setAyahOrder] = useState<number[]>(() =>
    (QURAN_AYAH_PUZZLE_DATA[0]?.ayahs || []).map((_, i) => i).sort(() => Math.random() - 0.5)
  );
  const [ayahSolved, setAyahSolved] = useState(false);

  const moveAyah = (fromIdx: number, toIdx: number) => {
    playSound('click');
    const updated = [...ayahOrder];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setAyahOrder(updated);

    const isCorrect = updated.every((val, idx) => val === idx);
    if (isCorrect) {
      setAyahSolved(true);
      triggerCelebration();
    }
  };

  const switchPuzzle = (idx: number) => {
    playSound('click');
    setSelectedPuzzleIdx(idx);
    const p = QURAN_AYAH_PUZZLE_DATA[idx];
    setAyahOrder(p.ayahs.map((_, i) => i).sort(() => Math.random() - 0.5));
    setAyahSolved(false);
  };

  // ==========================================
  // GAME 11: RAMADAN QUEST STATE
  // ==========================================
  const [completedRamadanTasks, setCompletedRamadanTasks] = useState<string[]>([]);
  const totalHasanat = completedRamadanTasks.reduce((acc, id) => {
    const task = RAMADAN_ADVENTURE_DATA.find((t) => t.id === id);
    return acc + (task ? task.hasanat : 0);
  }, 0);

  const toggleRamadanTask = (id: string) => {
    playSound('ding');
    setCompletedRamadanTasks((prev) => {
      const next = prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id];
      if (next.length === RAMADAN_ADVENTURE_DATA.length) {
        triggerCelebration();
      }
      return next;
    });
  };

  const resetAllGames = () => {
    playSound('shuffle');
    setCurrentCardIndex(0);
    setIsCardFlipped(false);
    initMemoryGame();
    setSalahSteps([...SALAH_STEPS_DATA].sort(() => Math.random() - 0.5));
    setSalahSolved(false);
    setWuduSteps([...WUDU_STEPS_DATA].sort(() => Math.random() - 0.5));
    setWuduSolved(false);
    setAyahOrder(currentPuzzle.ayahs.map((_, i) => i).sort(() => Math.random() - 0.5));
    setAyahSolved(false);
    setCompletedRamadanTasks([]);
    setPillars([...FIVE_PILLARS_DATA].sort(() => Math.random() - 0.5));
    setPillarSolved(false);
    setSelectedDuaIdx(null);
    setMatchedDuaPairs([]);
    setMannerIndex(0);
    setMannerSelectedOption(null);
    setVocabIndex(0);
    setVocabScore(0);
    setVocabSelectedOpt(null);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizSelectedOpt(null);
  };

  return (
    <div className="py-10 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#DEEFFB] to-[#E9F6F1] min-h-screen relative overflow-hidden">
      {/* Ambient Glow Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Navigation Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('/kids-zone/')}
              className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-[#0A9A63] hover:border-emerald-300 transition-colors shadow-2xs cursor-pointer"
              title="Return to Kids Zone"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100 px-2.5 py-0.5 rounded-md">
                  Interactive Kids Learning Games
                </span>
                <span className="text-xs text-amber-600 font-bold bg-amber-100 px-2 py-0.5 rounded-md">
                  {currentGame.badge}
                </span>
              </div>
              <h1 className="font-serif-heading text-2xl sm:text-3xl font-extrabold text-[#0E2145] mt-0.5">
                {currentGame.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                soundEnabled
                  ? 'bg-emerald-50 border-emerald-200 text-[#086A47]'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
              title={soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Sound ON' : 'Muted'}</span>
            </button>

            <button
              onClick={resetAllGames}
              className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset Game</span>
            </button>
          </div>
        </div>

        {/* Game Selection Horizontal Scroll Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {ISLAMIC_GAMES_DATA.map((game) => (
            <button
              key={game.id}
              onClick={() => {
                playSound('click');
                setSelectedGameId(game.id);
                resetAllGames();
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedGameId === game.id
                  ? 'bg-[#0A9A63] text-white shadow-md scale-102 ring-2 ring-emerald-300'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/90 shadow-2xs'
              }`}
            >
              {game.badge.includes('★') && <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
              <span>{game.title}</span>
            </button>
          ))}
        </div>

        {/* ============================================================ */}
        {/* GAME ARENA CONTAINER */}
        {/* ============================================================ */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-md min-h-[520px] flex flex-col justify-between">

          {/* ========================================================== */}
          {/* 1. FEATURED: 3D INTERACTIVE FLIP STUDY CARDS */}
          {/* ========================================================== */}
          {selectedGameId === 'flip-cards-study' && (
            <div className="space-y-6">
              
              {/* Header & Deck Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#0A9A63]" />
                    <span>3D Interactive Flipping Cards Studio</span>
                  </div>
                  <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145]">
                    {activeDeck.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activeDeck.desc} (Tap card or click "Flip Card" to rotate)
                  </p>
                </div>

                {/* Deck Switcher Buttons */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {Object.entries(FLIP_CARD_DECKS).map(([key, deck]) => (
                    <button
                      key={key}
                      onClick={() => {
                        playSound('click');
                        setSelectedDeckKey(key);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedDeckKey === key
                          ? 'bg-[#0E2145] text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {deck.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Deck Progress Bar & Mastered Status */}
              <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0E2145]">
                    Card {currentCardIndex + 1} of {activeDeckCards.length}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    {masteredCardIds.length} Mastered
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleMasteredCard(currentStudyCard.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                      isCurrentMastered
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${isCurrentMastered ? 'fill-amber-500 text-amber-500' : 'text-slate-400'}`} />
                    <span>{isCurrentMastered ? 'Mastered!' : 'Mark Mastered'}</span>
                  </button>

                  <button
                    onClick={handleShuffleDeck}
                    className="p-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 cursor-pointer"
                    title="Shuffle Deck"
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 3D Physical Card Flip Container */}
              <div className="perspective-1000 max-w-lg mx-auto py-4">
                <div
                  onClick={handleFlipStudyCard}
                  className={`relative w-full h-80 sm:h-88 rounded-3xl cursor-pointer transition-transform duration-700 transform-style-3d shadow-xl select-none ${
                    isCardFlipped ? 'rotate-y-180' : ''
                  }`}
                  style={{
                    transform: isCardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* CARD FRONT (Facing User Initially) */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden text-white shadow-2xl transform-style-3d"
                    style={{ transform: 'rotateY(0deg)' }}
                  >
                    {/* Background Slide/Card Placed Behind the Text */}
                    <div 
                      className="absolute inset-0 w-full h-full rounded-3xl border-2 border-emerald-300/80 bg-gradient-to-br from-[#084D35] via-[#0A6A48] to-[#0E2145] shadow-2xl z-0 pointer-events-none overflow-hidden"
                    >
                      {/* Background Islamic Star Watermark */}
                      <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full bg-emerald-400/10 blur-xl pointer-events-none" />
                      <div className="absolute top-4 right-4 text-emerald-300/30 text-6xl select-none font-serif">
                        ★
                      </div>
                    </div>

                    {/* Text and Content Placed in Front of the Slide/Card */}
                    <div className="relative z-10 w-full h-full flex flex-col justify-between" style={{ transform: 'translateZ(1px)' }}>
                      {/* Top Row: Badge & Flip Hint */}
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider text-emerald-100 border border-white/20">
                          {currentStudyCard.frontBadge}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-emerald-200/90 font-medium">
                          <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
                          <span>Tap to Flip</span>
                        </div>
                      </div>

                      {/* Middle Focus Area: Arabic & Title */}
                      <div className="text-center space-y-3 my-auto">
                        {currentStudyCard.iconSymbol && (
                          <div className="text-4xl sm:text-5xl">{currentStudyCard.iconSymbol}</div>
                        )}
                        {currentStudyCard.frontArabic && (
                          <p className="font-arabic text-5xl sm:text-6xl text-amber-300 font-bold drop-shadow-md py-1">
                            {currentStudyCard.frontArabic}
                          </p>
                        )}
                        <h4 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                          {currentStudyCard.frontTitle}
                        </h4>
                        {currentStudyCard.frontSubtitle && (
                          <p className="text-xs sm:text-sm text-emerald-100 font-medium">
                            {currentStudyCard.frontSubtitle}
                          </p>
                        )}
                      </div>

                      {/* Bottom Prompt */}
                      <div className="text-center text-xs text-emerald-200/80 border-t border-white/10 pt-3 flex items-center justify-center gap-2">
                        <span>🔄 Flip card to see translation & lesson</span>
                      </div>
                    </div>
                  </div>

                  {/* CARD BACK (Revealed when flipped 180deg) */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden rotate-y-180 text-[#0E2145] shadow-2xl transform-style-3d"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    {/* Background Slide/Card Placed Behind the Text */}
                    <div 
                      className="absolute inset-0 w-full h-full rounded-3xl border-2 border-amber-300/90 bg-gradient-to-br from-white via-[#F8FCF9] to-emerald-50 shadow-2xl z-0 pointer-events-none overflow-hidden"
                    />

                    {/* Text and Content Placed in Front of the Slide/Card */}
                    <div className="relative z-10 w-full h-full flex flex-col justify-between" style={{ transform: 'translateZ(1px)' }}>
                      {/* Top Row */}
                      <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-[#0A9A63]" />
                          <span>Card Revealed</span>
                        </span>

                        {currentStudyCard.backArabic && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              speakArabicText(currentStudyCard.backArabic);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-[#086A47] text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                            title="Listen to pronunciation"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen</span>
                          </button>
                        )}
                      </div>

                      {/* Middle Content */}
                      <div className="space-y-3 text-center my-auto overflow-y-auto max-h-52">
                        <h4 className="font-serif-heading text-xl font-bold text-[#0E2145]">
                          {currentStudyCard.backTitle}
                        </h4>

                        {currentStudyCard.backArabic && (
                          <p className="font-arabic text-2xl sm:text-3xl text-[#086A47] font-bold py-0.5">
                            {currentStudyCard.backArabic}
                          </p>
                        )}

                        {currentStudyCard.backTransliteration && (
                          <p className="text-xs font-bold text-amber-700 italic">
                            "{currentStudyCard.backTransliteration}"
                          </p>
                        )}

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                          {currentStudyCard.backMeaning}
                        </p>

                        {currentStudyCard.backFact && (
                          <div className="p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-200/70 text-[11px] text-emerald-900 font-semibold text-left">
                            💡 <span className="font-bold">Did you know?</span> {currentStudyCard.backFact}
                          </div>
                        )}
                      </div>

                      {/* Bottom Return Hint */}
                      <div className="text-center text-xs text-slate-400 border-t border-slate-100 pt-2 flex items-center justify-center gap-1">
                        <RotateCw className="w-3.5 h-3.5 text-slate-400" />
                        <span>Tap to flip back</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Navigation Controls: Prev / Flip / Next */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={handlePrevStudyCard}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeftIcon className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={handleFlipStudyCard}
                  className="px-6 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-2xl flex items-center gap-2 shadow-md transition-all cursor-pointer hover:scale-102"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>{isCardFlipped ? 'Flip to Front' : 'Flip Card 🔄'}</span>
                </button>

                <button
                  onClick={handleNextStudyCard}
                  className="px-4 py-2.5 bg-[#0E2145] hover:bg-[#153468] text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Next Card</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* 2. FEATURED: 3D MEMORY CARD FLIP MATCH */}
          {/* ========================================================== */}
          {selectedGameId === 'islamic-memory-game' && (
            <div className="space-y-6">
              
              {/* Header & Theme / Difficulty Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>3D Memory Flip Match</span>
                  </div>
                  <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145]">
                    Flip & Match Sacred Islamic Symbols
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click cards to flip them over. Find all matching pairs in the fewest moves!
                  </p>
                </div>

                {/* Theme Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Theme:</span>
                  <div className="flex rounded-xl bg-slate-100 p-1">
                    <button
                      onClick={() => setMemoryTheme('symbols')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        memoryTheme === 'symbols' ? 'bg-white text-[#086A47] shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Icons 🕋
                    </button>
                    <button
                      onClick={() => setMemoryTheme('animals')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        memoryTheme === 'animals' ? 'bg-white text-[#086A47] shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Animals 🦁
                    </button>
                    <button
                      onClick={() => setMemoryTheme('gooddeeds')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        memoryTheme === 'gooddeeds' ? 'bg-white text-[#086A47] shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Good Deeds 😊
                    </button>
                  </div>
                </div>
              </div>

              {/* Stats Bar: Moves, Matches, Timer */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8FBFF] p-3.5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#0A9A63]" />
                    <span>Moves: {movesCount}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span>Pairs: {matchedTileKeys.length} / {memoryPairCount}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Timer className="w-4 h-4 text-blue-500" />
                    <span>Time: {memoryTimer}s</span>
                  </span>
                </div>

                {/* Difficulty selector */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-500 font-bold">Cards:</span>
                  {[4, 6, 8].map((count) => (
                    <button
                      key={count}
                      onClick={() => setMemoryPairCount(count)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        memoryPairCount === count
                          ? 'bg-[#0A9A63] text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {count * 2} Cards
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Flipping Card Tiles Grid */}
              <div className={`grid gap-3 sm:gap-4 max-w-2xl mx-auto ${
                memoryPairCount === 4 ? 'grid-cols-4' : memoryPairCount === 6 ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-4'
              }`}>
                {memoryTiles.map((tile, idx) => {
                  const isFlipped = flippedTileIndices.includes(idx) || matchedTileKeys.includes(tile.matchKey);
                  const isMatched = matchedTileKeys.includes(tile.matchKey);

                  return (
                    <div
                      key={tile.uniqueId}
                      onClick={() => handleTileClick(idx)}
                      className="perspective-1000 h-28 sm:h-32 cursor-pointer select-none"
                    >
                      <div
                        className={`relative w-full h-full rounded-2xl transition-transform duration-500 transform-style-3d shadow-sm ${
                          isFlipped ? 'rotate-y-180' : ''
                        }`}
                        style={{
                          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                        }}
                      >
                        {/* TILE BACK (Face down - Islamic pattern) */}
                        <div className="absolute inset-0 w-full h-full rounded-2xl p-3 flex flex-col items-center justify-center backface-hidden border-2 border-emerald-600 bg-gradient-to-br from-[#0E2145] to-[#0A6A48] text-amber-300 shadow-md">
                          <span className="text-2xl font-serif select-none drop-shadow-sm">☪</span>
                          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-200 mt-1">
                            Flip
                          </span>
                        </div>

                        {/* TILE FRONT (Face up - Symbol revealed) */}
                        <div
                          className={`absolute inset-0 w-full h-full rounded-2xl p-2.5 flex flex-col items-center justify-center backface-hidden rotate-y-180 border-2 transition-all ${
                            isMatched
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-md ring-2 ring-emerald-300'
                              : 'bg-white border-amber-300 text-slate-800 shadow-lg'
                          }`}
                          style={{ transform: 'rotateY(180deg)' }}
                        >
                          <span className="text-3xl sm:text-4xl drop-shadow-xs">{tile.emoji}</span>
                          <p className="text-[11px] font-bold text-center mt-1 leading-tight line-clamp-1">
                            {tile.name}
                          </p>
                          {isMatched && (
                            <span className="text-[9px] font-extrabold text-[#086A47] uppercase mt-0.5">
                              ✓ Matched
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Victory Celebration Card */}
              {matchedTileKeys.length === memoryPairCount && (
                <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-[#0A9A63] text-white text-center space-y-2 shadow-xl animate-in zoom-in-95 duration-300">
                  <div className="text-4xl">🎉 🌟 🏆</div>
                  <h4 className="font-serif-heading text-2xl font-extrabold">
                    Alhamdulillah! MashaAllah You Did It!
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-100 font-medium">
                    You matched all {memoryPairCount} pairs in {movesCount} moves and {memoryTimer} seconds!
                  </p>
                  <button
                    onClick={initMemoryGame}
                    className="mt-3 px-6 py-2.5 bg-white text-[#086A47] font-extrabold text-xs rounded-full shadow-md hover:bg-emerald-50 transition-all cursor-pointer"
                  >
                    Play Again 🔄
                  </button>
                </div>
              )}

            </div>
          )}

          {/* ========================================================== */}
          {/* 3. STEP-BY-STEP SALAH SEQUENCE */}
          {/* ========================================================== */}
          {selectedGameId === 'salah-order-game' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100 px-3 py-1 rounded-full">
                  Step Sequence Challenge
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Arrange the 8 Sacred Postures of Salah
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Use the ▲ and ▼ buttons to move each step into the correct prayer order.
                </p>
              </div>

              <div className="space-y-3 max-w-xl mx-auto">
                {salahSteps.map((item, idx) => {
                  const isCorrectPos = item.step === idx + 1;
                  return (
                    <div
                      key={item.name}
                      className={`p-4 rounded-2xl flex items-center justify-between border transition-all duration-200 ${
                        isCorrectPos
                          ? 'bg-emerald-50/70 border-emerald-300 shadow-2xs'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center ${
                            isCorrectPos
                              ? 'bg-[#0A9A63] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {idx + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-[#0E2145]">
                              {item.name}
                            </span>
                            <span className="font-arabic text-sm text-[#086A47] font-bold">
                              {item.arabic}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          disabled={idx === 0}
                          onClick={() => moveSalah(idx, idx - 1)}
                          className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer"
                        >
                          ▲
                        </button>
                        <button
                          disabled={idx === salahSteps.length - 1}
                          onClick={() => moveSalah(idx, idx + 1)}
                          className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {salahSolved && (
                <div className="p-5 rounded-2xl bg-emerald-100 text-center text-[#086A47] font-bold text-sm">
                  Alhamdulillah! Perfect Salah sequence achieved! May Allah accept our prayers!
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* 4. 5 PILLARS TOWER BUILDER */}
          {/* ========================================================== */}
          {selectedGameId === 'five-pillars-game' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100 px-3 py-1 rounded-full">
                  Creed & Pillars Builder
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Build the 5 Pillars of Islam Tower
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Stack the Five Pillars in their sacred foundation order from 1 to 5.
                </p>
              </div>

              <div className="space-y-3 max-w-lg mx-auto">
                {pillars.map((pillar, idx) => {
                  const isCorrectPos = pillar.order === idx + 1;
                  return (
                    <div
                      key={pillar.nameEnglish}
                      className={`p-4 rounded-2xl flex items-center justify-between border transition-all ${
                        isCorrectPos
                          ? 'bg-emerald-50/80 border-emerald-300'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center ${
                            isCorrectPos ? 'bg-[#0A9A63] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          #{idx + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#0E2145]">
                              {pillar.nameEnglish}
                            </span>
                            <span className="font-arabic text-base text-[#086A47] font-bold">
                              {pillar.nameArabic}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 font-medium">
                            {pillar.meaning}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          disabled={idx === 0}
                          onClick={() => movePillar(idx, idx - 1)}
                          className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer"
                        >
                          ▲
                        </button>
                        <button
                          disabled={idx === pillars.length - 1}
                          onClick={() => movePillar(idx, idx + 1)}
                          className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {pillarSolved && (
                <div className="p-5 rounded-2xl bg-emerald-100 text-center text-[#086A47] font-bold text-sm">
                  SubhanAllah! The 5 Pillars of Islam are standing tall and firm!
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* 5. DAILY MASNOON DUA MATCHER */}
          {/* ========================================================== */}
          {selectedGameId === 'match-the-dua-game' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
                  Daily Sunnah Supplications
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Match Everyday Moments to the Sunnah Dua
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Learn what Prophet Muhammad (ﷺ) recited during meals, bedtime, and travel.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {duaItems.map((dua, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#F8FBFF] border border-slate-200 space-y-2 hover:border-emerald-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#086A47] uppercase tracking-wider">
                        {dua.situation}
                      </span>
                      <button
                        onClick={() => speakArabicText(dua.duaArabic)}
                        className="p-1.5 rounded-lg bg-emerald-50 text-[#0A9A63] hover:bg-emerald-100 cursor-pointer"
                        title="Listen"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-arabic text-2xl text-right text-[#0E2145] py-1 font-bold">
                      {dua.duaArabic}
                    </p>
                    <p className="text-xs font-bold text-amber-700 italic">
                      "{dua.transliteration}"
                    </p>
                    <p className="text-xs text-slate-600 font-medium">
                      Meaning: {dua.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* 6. ISLAMIC MANNERS & AKHLAQ CHOICES */}
          {/* ========================================================== */}
          {selectedGameId === 'islamic-manners-game' && (
            <div className="space-y-6 max-w-xl mx-auto">
              <div className="text-center">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
                  Akhlaq & Sunnah Character
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Scenario {mannerIndex + 1} of {mannersScenarios.length}: {mannersScenarios[mannerIndex].title}
                </h3>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
                <p className="text-sm font-bold text-[#0E2145] leading-relaxed">
                  "{mannersScenarios[mannerIndex].prompt}"
                </p>

                <div className="space-y-2.5 pt-2">
                  {mannersScenarios[mannerIndex].options.map((opt, oIdx) => {
                    const isSelected = mannerSelectedOption === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => {
                          playSound(opt.correct ? 'ding' : 'click');
                          setMannerSelectedOption(oIdx);
                          if (opt.correct) triggerCelebration();
                        }}
                        className={`w-full p-4 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all border cursor-pointer ${
                          isSelected
                            ? opt.correct
                              ? 'bg-emerald-100 border-[#0A9A63] text-[#086A47]'
                              : 'bg-rose-50 border-rose-300 text-rose-800'
                            : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-xs mt-0.5">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt.text}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {mannerSelectedOption !== null && (
                  <div
                    className={`p-4 rounded-xl text-xs font-medium ${
                      mannersScenarios[mannerIndex].options[mannerSelectedOption].correct
                        ? 'bg-emerald-100 text-[#086A47]'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {mannersScenarios[mannerIndex].options[mannerSelectedOption].feedback}
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  disabled={mannerIndex === 0}
                  onClick={() => {
                    setMannerIndex(i => i - 1);
                    setMannerSelectedOption(null);
                  }}
                  className="px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl disabled:opacity-30 cursor-pointer"
                >
                  Previous
                </button>

                <button
                  disabled={mannerIndex === mannersScenarios.length - 1}
                  onClick={() => {
                    setMannerIndex(i => i + 1);
                    setMannerSelectedOption(null);
                  }}
                  className="px-5 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl disabled:opacity-30 cursor-pointer shadow-xs"
                >
                  Next Scenario
                </button>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* 7. QURAN VOCABULARY MATCH */}
          {/* ========================================================== */}
          {selectedGameId === 'quran-vocab-game' && (
            <div className="space-y-6 max-w-lg mx-auto text-center">
              <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                Quranic Words Mastery
              </span>
              <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145]">
                What is the English Meaning of this Quranic Word?
              </h3>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-50 via-teal-50 to-emerald-50 border border-purple-200 space-y-4">
                <p className="font-arabic text-5xl text-[#0E2145] font-bold drop-shadow-sm">
                  {vocabCards[vocabIndex].arabic}
                </p>
                <p className="text-xs font-bold text-purple-800">
                  Phonetic: {vocabCards[vocabIndex].translit}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {vocabCards[vocabIndex].options.map((opt, oIdx) => {
                  const isSelected = vocabSelectedOpt === opt;
                  const isCorrect = opt === vocabCards[vocabIndex].correct;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => {
                        setVocabSelectedOpt(opt);
                        if (isCorrect) {
                          playSound('ding');
                          setVocabScore(s => s + 1);
                          triggerCelebration();
                        } else {
                          playSound('click');
                        }
                      }}
                      className={`p-3.5 rounded-2xl text-xs font-bold transition-all border cursor-pointer ${
                        isSelected
                          ? isCorrect
                            ? 'bg-emerald-100 border-[#0A9A63] text-[#086A47]'
                            : 'bg-rose-50 border-rose-300 text-rose-800'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {vocabSelectedOpt && (
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setVocabIndex((i) => (i + 1) % vocabCards.length);
                      setVocabSelectedOpt(null);
                    }}
                    className="px-6 py-2.5 bg-[#0E2145] hover:bg-[#183569] text-white text-xs font-bold rounded-2xl transition-all cursor-pointer shadow-xs"
                  >
                    Next Quranic Word →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* 8. KIDS FAST QUIZ */}
          {/* ========================================================== */}
          {selectedGameId === 'kids-quiz-game' && (
            <div className="space-y-6 max-w-lg mx-auto text-center">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                Question {quizIndex + 1} of {quizQuestions.length}
              </span>
              <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145]">
                {quizQuestions[quizIndex].q}
              </h3>

              <div className="space-y-2.5 pt-2">
                {quizQuestions[quizIndex].options.map((opt, oIdx) => {
                  const isSelected = quizSelectedOpt === opt;
                  const isCorrect = opt === quizQuestions[quizIndex].answer;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => {
                        setQuizSelectedOpt(opt);
                        if (isCorrect) {
                          playSound('ding');
                          setQuizScore(s => s + 1);
                          triggerCelebration();
                        } else {
                          playSound('click');
                        }
                      }}
                      className={`w-full p-4 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all border cursor-pointer ${
                        isSelected
                          ? isCorrect
                            ? 'bg-emerald-100 border-[#0A9A63] text-[#086A47]'
                            : 'bg-rose-50 border-rose-300 text-rose-800'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {String.fromCharCode(65 + oIdx)}. {opt}
                    </button>
                  );
                })}
              </div>

              {quizSelectedOpt && (
                <div className="pt-3">
                  <button
                    onClick={() => {
                      setQuizIndex((i) => (i + 1) % quizQuestions.length);
                      setQuizSelectedOpt(null);
                    }}
                    className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-2xl transition-all cursor-pointer shadow-xs"
                  >
                    Next Quiz Question →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* 9. WUDU STEPS SEQUENCE GAME */}
          {/* ========================================================== */}
          {selectedGameId === 'wudu-order-game' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full flex items-center gap-1.5 justify-center w-fit mx-auto">
                  <Droplets className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Purification & Sunnah Sequence</span>
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Step-by-Step Sacred Wudu Sequence
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Arrange the 8 sacred steps of Wudu in correct Sunnah order from Niyyah to feet. Use the arrow buttons to position each step.
                </p>
              </div>

              <div className="space-y-3 max-w-2xl mx-auto">
                {wuduSteps.map((stepItem, idx) => {
                  const isCorrectPos = stepItem.step === idx + 1;
                  return (
                    <div
                      key={stepItem.name}
                      className={`p-4 rounded-2xl flex items-center justify-between border transition-all ${
                        isCorrectPos
                          ? 'bg-cyan-50/70 border-cyan-300 shadow-2xs'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                            isCorrectPos ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          #{idx + 1}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-[#0E2145]">
                              {stepItem.name}
                            </span>
                            <span className="font-arabic text-base text-cyan-700 font-bold">
                              {stepItem.arabic}
                            </span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                            {stepItem.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 ml-3">
                        <button
                          disabled={idx === 0}
                          onClick={() => moveWudu(idx, idx - 1)}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer shadow-2xs"
                          title="Move step up"
                        >
                          ▲
                        </button>
                        <button
                          disabled={idx === wuduSteps.length - 1}
                          onClick={() => moveWudu(idx, idx + 1)}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer shadow-2xs"
                          title="Move step down"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {wuduSolved ? (
                <div className="p-6 rounded-2xl bg-cyan-100/90 border border-cyan-300 text-center max-w-xl mx-auto shadow-sm">
                  <div className="w-12 h-12 bg-cyan-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xl font-bold">
                    💧
                  </div>
                  <h4 className="text-base font-bold text-cyan-900">
                    MashaAllah! Perfect Wudu Sequence!
                  </h4>
                  <p className="text-xs text-cyan-800 mt-1">
                    You have mastered the complete Sunnah ablution. Cleanliness is half of faith!
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <span className="text-xs text-slate-500">
                    Tip: Match each step number with its correct Sunnah sequence. Correct steps turn light cyan!
                  </span>
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* 10. QURAN AYAH ORDER PUZZLE */}
          {/* ========================================================== */}
          {selectedGameId === 'quran-ayah-puzzle' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1.5 justify-center w-fit mx-auto">
                  <BookOpen className="w-3.5 h-3.5 text-[#0A9A63]" />
                  <span>Sacred Quranic Verses</span>
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Quran Ayah Order Puzzle
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Arrange the sacred verses in divine order. Listen to recitation, check the English translation, and complete the Surah!
                </p>

                {/* Surah Switcher Tabs */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  {QURAN_AYAH_PUZZLE_DATA.map((p, pIdx) => (
                    <button
                      key={p.id}
                      onClick={() => switchPuzzle(pIdx)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedPuzzleIdx === pIdx
                          ? 'bg-[#0E2145] text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {p.surahName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Surah Reward Fact */}
              <div className="max-w-2xl mx-auto p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-center text-xs text-amber-900 font-medium">
                🌟 <span className="font-bold">Hadith Virtue:</span> {currentPuzzle.rewardFact}
              </div>

              {/* Ayah Order Items */}
              <div className="space-y-3 max-w-2xl mx-auto">
                {ayahOrder.map((originalIndex, slotIndex) => {
                  const ayah = currentPuzzle.ayahs[originalIndex];
                  const isCorrectSlot = originalIndex === slotIndex;

                  return (
                    <div
                      key={originalIndex}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                        isCorrectSlot
                          ? 'bg-emerald-50/80 border-emerald-300 shadow-2xs'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                              isCorrectSlot ? 'bg-[#0A9A63] text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            Ayah {slotIndex + 1}
                          </div>
                          <div>
                            <p className="font-arabic text-xl sm:text-2xl text-right text-[#086A47] font-bold leading-relaxed mb-1">
                              {ayah.arabic}
                            </p>
                            <p className="text-xs text-slate-600 italic font-serif">
                              "{ayah.transliteration}"
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5 font-medium">
                              {ayah.translation}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-center gap-1 shrink-0 ml-2">
                          <button
                            disabled={slotIndex === 0}
                            onClick={() => moveAyah(slotIndex, slotIndex - 1)}
                            className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer shadow-2xs"
                            title="Move ayah up"
                          >
                            ▲
                          </button>
                          <button
                            disabled={slotIndex === ayahOrder.length - 1}
                            onClick={() => moveAyah(slotIndex, slotIndex + 1)}
                            className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-30 hover:bg-slate-100 cursor-pointer shadow-2xs"
                            title="Move ayah down"
                          >
                            ▼
                          </button>
                          <button
                            onClick={() => speakArabicText(ayah.arabic)}
                            className="p-1.5 bg-emerald-50 text-[#086A47] rounded-lg hover:bg-emerald-100 cursor-pointer text-xs mt-1"
                            title="Listen to ayah"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {ayahSolved && (
                <div className="p-6 rounded-2xl bg-emerald-100 border border-emerald-300 text-center max-w-xl mx-auto shadow-sm">
                  <div className="w-12 h-12 bg-[#0A9A63] text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xl font-bold">
                    📖
                  </div>
                  <h4 className="text-base font-bold text-[#086A47]">
                    SubhanAllah! Complete Surah Assembled!
                  </h4>
                  <p className="text-xs text-emerald-800 mt-1">
                    You placed all holy Ayahs in divine recitation sequence. May Allah fill your heart with the light of the Quran!
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* 11. RAMADAN DAILY SUNNAH QUEST */}
          {/* ========================================================== */}
          {selectedGameId === 'ramadan-adventure-game' && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1.5 justify-center w-fit mx-auto">
                  <Moon className="w-3.5 h-3.5 text-amber-600" />
                  <span>Blessed Month Adventure</span>
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#0E2145] mt-2">
                  Ramadan Daily Sunnah Quest
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Journey through a blessed Ramadan day from pre-dawn Suhoor to night Taraweeh. Complete Sunnah deeds and gather heavenly Hasanat points!
                </p>
              </div>

              {/* Hasanat Scoreboard & Progress Banner */}
              <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-gradient-to-r from-[#0E2145] to-[#16386E] text-white flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-2xl">
                    🏆
                  </div>
                  <div>
                    <div className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                      Ramadan Hasanat Bank
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold flex items-center gap-1.5">
                      <span>+{totalHasanat}</span>
                      <span className="text-xs font-normal text-slate-300">Hasanat Points</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-300">
                    Completed Deeds
                  </div>
                  <div className="text-lg font-bold text-amber-300">
                    {completedRamadanTasks.length} / {RAMADAN_ADVENTURE_DATA.length}
                  </div>
                </div>
              </div>

              {/* Quest Milestone Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-w-4xl mx-auto">
                {RAMADAN_ADVENTURE_DATA.map((task) => {
                  const isDone = completedRamadanTasks.includes(task.id);

                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleRamadanTask(task.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isDone
                          ? 'bg-emerald-50/90 border-emerald-300 shadow-2xs'
                          : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold text-amber-800 bg-amber-100/90 px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                            <span>{task.icon}</span>
                            <span>{task.timeSlot}</span>
                          </span>
                          <span className="text-xs font-extrabold text-[#086A47] bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            +{task.hasanat} Hasanat
                          </span>
                        </div>

                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-bold text-[#0E2145]">
                            {task.title}
                          </h4>
                          <span className="font-arabic text-sm text-[#086A47] font-bold">
                            {task.arabic}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                          {task.task}
                        </p>
                      </div>

                      <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-400">
                          {isDone ? 'Deed completed!' : 'Click to complete deed'}
                        </span>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all ${
                            isDone
                              ? 'bg-[#0A9A63] text-white font-bold ring-2 ring-emerald-200'
                              : 'border-2 border-slate-300'
                          }`}
                        >
                          {isDone ? '✓' : ''}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {completedRamadanTasks.length === RAMADAN_ADVENTURE_DATA.length && (
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-300 text-center max-w-xl mx-auto shadow-sm">
                  <div className="w-14 h-14 bg-amber-400 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-2xl font-bold shadow-xs">
                    ⭐
                  </div>
                  <h4 className="text-lg font-bold text-amber-950">
                    Ramadan Mubarak Champion!
                  </h4>
                  <p className="text-xs text-amber-900 mt-1 max-w-md mx-auto">
                    You have completed all 6 blessed Sunnah milestones and accumulated maximum Hasanat deeds! May Allah accept your fasts, prayers, and good deeds.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
