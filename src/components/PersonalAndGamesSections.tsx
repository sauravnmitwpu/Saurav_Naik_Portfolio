import { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Code2,
  Crown,
  Mic,
  RotateCcw,
  Target,
} from 'lucide-react';
import {
  AWARDS_DATA,
  HOBBIES_DATA,
  type HobbyItem,
} from '../data/portfolioData';
import {
  createMemoryDeck,
  evaluateBoard,
  getBestAiMove,
  isDeckComplete,
  type CellValue,
  type MemoryCardItem,
} from '../utils/portfolioLogic';

function HobbyIcon({ motif }: { motif: HobbyItem['motif'] }) {
  const cls = 'w-4 h-4 text-[#9A6B16] dark:text-[#E5B95C] shrink-0';
  switch (motif) {
    case 'reading':
      return <BookOpen className={cls} />;
    case 'table-tennis':
      return <Target className={cls} />;
    case 'chess':
      return <Crown className={cls} />;
    case 'badminton':
      return <Activity className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'speaking':
    default:
      return <Mic className={cls} />;
  }
}

export function PersonalAndGamesSections() {
  const [activeGame, setActiveGame] = useState<'tictactoe' | 'memory'>('tictactoe');

  // Tic-Tac-Toe state
  const [board, setBoard] = useState<CellValue[]>(() => Array(9).fill(null));
  const [difficulty, setDifficulty] = useState<'classic' | 'master'>('master');
  const [scores, setScores] = useState({ wins: 0, draws: 0, losses: 0 });
  const [isAiThinking, setIsAiThinking] = useState(false);

  const outcome = evaluateBoard(board);

  const resetTicTacToe = () => {
    setBoard(Array(9).fill(null));
    setIsAiThinking(false);
  };

  const handleCellClick = (index: number) => {
    if (board[index] !== null || outcome.winner || isAiThinking) return;
    const afterPlayer = [...board];
    afterPlayer[index] = 'X';
    setBoard(afterPlayer);

    const playerResult = evaluateBoard(afterPlayer);
    if (playerResult.winner === 'X') {
      setScores((prev) => ({ ...prev, wins: prev.wins + 1 }));
      return;
    }
    if (playerResult.winner === 'draw') {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      return;
    }

    setIsAiThinking(true);
    window.setTimeout(() => {
      const aiIdx = getBestAiMove(afterPlayer, difficulty);
      if (aiIdx >= 0) {
        const afterAi = [...afterPlayer];
        afterAi[aiIdx] = 'O';
        setBoard(afterAi);
        const aiResult = evaluateBoard(afterAi);
        if (aiResult.winner === 'O') {
          setScores((prev) => ({ ...prev, losses: prev.losses + 1 }));
        } else if (aiResult.winner === 'draw') {
          setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
        }
      }
      setIsAiThinking(false);
    }, 220);
  };

  // Memory Matrix state
  const [deck, setDeck] = useState<MemoryCardItem[]>(() => createMemoryDeck());
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isCheckingPair, setIsCheckingPair] = useState(false);

  const memoryComplete = isDeckComplete(deck);

  useEffect(() => {
    if (flippedIds.length !== 2) return;
    const [firstId, secondId] = flippedIds;
    const first = deck.find((c) => c.id === firstId);
    const second = deck.find((c) => c.id === secondId);
    if (!first || !second) return;

    setIsCheckingPair(true);
    const timer = window.setTimeout(() => {
      if (first.symbolKey === second.symbolKey) {
        setDeck((prev) =>
          prev.map((card) =>
            card.id === firstId || card.id === secondId
              ? { ...card, isMatched: true, isFlipped: true }
              : card,
          ),
        );
      } else {
        setDeck((prev) =>
          prev.map((card) =>
            card.id === firstId || card.id === secondId
              ? { ...card, isFlipped: false }
              : card,
          ),
        );
      }
      setFlippedIds([]);
      setIsCheckingPair(false);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [flippedIds, deck]);

  const handleCardClick = (id: string) => {
    if (isCheckingPair || flippedIds.length >= 2) return;
    const target = deck.find((c) => c.id === id);
    if (!target || target.isMatched || target.isFlipped) return;

    setDeck((prev) => prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c)));
    const nextFlipped = [...flippedIds, id];
    setFlippedIds(nextFlipped);
    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
    }
  };

  const resetMemoryGame = () => {
    setDeck(createMemoryDeck());
    setFlippedIds([]);
    setMoves(0);
    setIsCheckingPair(false);
  };

  return (
    <>
      {/* 10. Hobbies */}
      <section
        id="hobbies"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
            10. Hobbies
          </h2>
          <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
            Books, sports, strategic games, and interests that keep me energized and curious.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOBBIES_DATA.map((hobby) => (
            <article
              key={hobby.id}
              className="radiant-card group overflow-hidden rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 flex flex-col"
            >
              <div className="overflow-hidden aspect-[4/3] bg-[#EAE6DC] dark:bg-[#0B0E16]">
                <img
                  src={hobby.image}
                  alt={hobby.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-center gap-2.5">
                  <HobbyIcon motif={hobby.motif} />
                  <h3 className="text-lg font-semibold text-[#111318] dark:text-[#F4F5F7]">
                    {hobby.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
                  {hobby.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 11. Interactive Games */}
      <section
        id="games"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              11. Games
            </h2>
            <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
              Take a quick break with two browser-based engineering mini-games.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE6DC] dark:bg-[#11151E] w-fit"
            role="tablist"
            aria-label="Choose a game"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGame === 'tictactoe'}
              onClick={() => setActiveGame('tictactoe')}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGame === 'tictactoe'
                  ? 'bg-white dark:bg-[#232A38] text-[#111318] dark:text-white shadow-sm'
                  : 'text-[#5A6070] dark:text-[#8E98A8] hover:text-[#111318] dark:hover:text-white'
              }`}
            >
              Minimax Tic-Tac-Toe
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGame === 'memory'}
              onClick={() => setActiveGame('memory')}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGame === 'memory'
                  ? 'bg-white dark:bg-[#232A38] text-[#111318] dark:text-white shadow-sm'
                  : 'text-[#5A6070] dark:text-[#8E98A8] hover:text-[#111318] dark:hover:text-white'
              }`}
            >
              Tech Stack Memory
            </button>
          </div>
        </div>

        <div className="radiant-card rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 p-6 sm:p-8">
          {activeGame === 'tictactoe' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-5">
                <div>
                  <h3 className="text-xl font-semibold text-[#111318] dark:text-[#F4F5F7]">
                    Minimax Tic-Tac-Toe
                  </h3>
                  <p className="mt-2 text-sm text-[#4E5566] dark:text-[#AEB7C7]">
                    You play as <strong className="text-[#9A6B16] dark:text-[#E5B95C]">X</strong>.
                    In Master mode, the AI searches the full game tree using Minimax.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDifficulty('classic');
                      resetTicTacToe();
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors ${
                      difficulty === 'classic'
                        ? 'border-[#9A6B16] dark:border-[#E5B95C] text-[#9A6B16] dark:text-[#E5B95C]'
                        : 'border-[#E5E2D9] dark:border-white/15 text-[#5A6070] dark:text-[#8E98A8]'
                    }`}
                  >
                    Classic
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDifficulty('master');
                      resetTicTacToe();
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors ${
                      difficulty === 'master'
                        ? 'border-[#9A6B16] dark:border-[#E5B95C] text-[#9A6B16] dark:text-[#E5B95C]'
                        : 'border-[#E5E2D9] dark:border-white/15 text-[#5A6070] dark:text-[#8E98A8]'
                    }`}
                  >
                    Master (Minimax)
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E5E2D9] dark:border-white/10">
                  <div>
                    <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Wins</p>
                    <p className="text-xl font-bold tabular-nums text-[#111318] dark:text-[#F4F5F7]">
                      {scores.wins}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Draws</p>
                    <p className="text-xl font-bold tabular-nums text-[#111318] dark:text-[#F4F5F7]">
                      {scores.draws}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">AI Wins</p>
                    <p className="text-xl font-bold tabular-nums text-[#111318] dark:text-[#F4F5F7]">
                      {scores.losses}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-[#111318] dark:text-[#F4F5F7]" data-testid="tictactoe-status">
                    {outcome.winner === 'X' && 'You win this round.'}
                    {outcome.winner === 'O' && 'AI wins this round.'}
                    {outcome.winner === 'draw' && 'Round ended in a draw.'}
                    {!outcome.winner && (isAiThinking ? 'AI is thinking…' : 'Your turn (X)')}
                  </p>

                  <button
                    type="button"
                    onClick={resetTicTacToe}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C5] dark:border-white/15 px-3.5 py-2 text-xs font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>New Round</span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-7 flex justify-center">
                <div className="grid grid-cols-3 gap-3 w-full max-w-[300px]">
                  {board.map((cell, idx) => {
                    const isWinCell = outcome.line?.includes(idx) ?? false;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCellClick(idx)}
                        aria-label={`Board cell ${idx + 1}${cell ? ` marked ${cell}` : ' empty'}`}
                        disabled={Boolean(cell || outcome.winner || isAiThinking)}
                        className={`aspect-square rounded-xl border text-3xl font-bold font-mono transition-colors cursor-pointer disabled:cursor-default ${
                          isWinCell
                            ? 'border-[#9A6B16] dark:border-[#E5B95C] bg-[#9A6B16]/12 dark:bg-[#E5B95C]/15'
                            : 'border-[#E5E2D9] dark:border-white/12 bg-[#F7F6F2] dark:bg-[#0B0E16] hover:border-[#9A6B16]/60 dark:hover:border-[#E5B95C]/60'
                        } ${
                          cell === 'X'
                            ? 'text-[#9A6B16] dark:text-[#E5B95C]'
                            : 'text-[#1D4ED8] dark:text-[#6BA0FF]'
                        }`}
                      >
                        {cell}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-[#111318] dark:text-[#F4F5F7]">
                    Tech Stack Memory Match
                  </h3>
                  <p className="mt-1 text-sm text-[#4E5566] dark:text-[#AEB7C7]">
                    Flip two cards at a time to match all 6 engineering technology pairs.
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Moves</p>
                    <p className="text-xl font-bold tabular-nums text-[#111318] dark:text-[#F4F5F7]">
                      {moves}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetMemoryGame}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C5] dark:border-white/15 px-3.5 py-2 text-xs font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Shuffle</span>
                  </button>
                </div>
              </div>

              {memoryComplete && (
                <p className="text-sm font-semibold text-[#9A6B16] dark:text-[#E5B95C]">
                  All pairs matched in {moves} moves. Click Shuffle to play again.
                </p>
              )}

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {deck.map((card, index) => {
                  const revealed = card.isFlipped || card.isMatched;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleCardClick(card.id)}
                      aria-label={revealed ? `Card ${card.label}` : `Hidden memory card ${index + 1}`}
                      className={`aspect-[4/5] rounded-xl border font-mono text-sm font-semibold transition-all cursor-pointer ${
                        card.isMatched
                          ? 'border-[#9A6B16] dark:border-[#E5B95C] bg-[#9A6B16]/12 dark:bg-[#E5B95C]/15 text-[#9A6B16] dark:text-[#E5B95C]'
                          : revealed
                          ? 'border-[#1D4ED8] dark:border-[#6BA0FF] bg-[#1D4ED8]/10 dark:bg-[#6BA0FF]/15 text-[#1D4ED8] dark:text-[#6BA0FF]'
                          : 'border-[#E5E2D9] dark:border-white/12 bg-[#F7F6F2] dark:bg-[#0B0E16] text-[#5A6070] dark:text-[#697385] hover:border-[#9A6B16]/60 dark:hover:border-[#E5B95C]/60'
                      }`}
                    >
                      {revealed ? card.label : '?'}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 12. Awards & Achievements */}
      <section
        id="awards"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
            12. Awards &amp; Achievements
          </h2>
          <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
            Honors, hackathon wins, leadership roles, and community initiatives.
          </p>
        </div>

        <div className="divide-y divide-[#E5E2D9] dark:divide-white/10 border-y border-[#E5E2D9] dark:border-white/10">
          {AWARDS_DATA.map((award) => (
            <div
              key={award.id}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-2 font-mono text-xs tabular-nums text-[#9A6B16] dark:text-[#E5B95C]">
                {award.date}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold text-[#111318] dark:text-[#F4F5F7]">
                  {award.title}
                </h3>
                <p className="text-xs text-[#5A6070] dark:text-[#8E98A8] mt-0.5">
                  {award.organization} <span aria-hidden="true">·</span> {award.category}
                </p>
              </div>
              <div className="md:col-span-6 text-sm text-[#4E5566] dark:text-[#AEB7C7] leading-relaxed">
                {award.description}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
