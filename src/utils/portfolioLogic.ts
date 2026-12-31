import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillGroup,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterSkillGroups(
  groups: SkillGroup[],
  category: SkillCategory,
): SkillGroup[] {
  if (category === 'All') {
    return groups;
  }
  return groups.filter((group) => group.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedSubject.length < 3) {
    errors.subject = 'Please enter a short subject.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please include at least 10 characters in your message.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export type CellValue = 'X' | 'O' | null;

const WINNING_LINES: readonly [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export interface TicTacToeOutcome {
  winner: 'X' | 'O' | 'draw' | null;
  line: readonly [number, number, number] | null;
}

export function evaluateBoard(board: readonly CellValue[]): TicTacToeOutcome {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: 'draw', line: null };
  }
  return { winner: null, line: null };
}

function minimax(board: CellValue[], isMaximizing: boolean, depth: number): number {
  const outcome = evaluateBoard(board);
  if (outcome.winner === 'O') return 10 - depth;
  if (outcome.winner === 'X') return depth - 10;
  if (outcome.winner === 'draw') return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }

  let best = Infinity;
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = 'X';
      best = Math.min(best, minimax(board, true, depth + 1));
      board[i] = null;
    }
  }
  return best;
}

export function getBestAiMove(
  board: readonly CellValue[],
  difficulty: 'classic' | 'master' = 'master',
): number {
  const emptyIndices: number[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) emptyIndices.push(i);
  }
  if (emptyIndices.length === 0) return -1;

  if (difficulty === 'classic') {
    // Check immediate win, then immediate block, else center/first corner/first empty.
    for (const idx of emptyIndices) {
      const next = [...board];
      next[idx] = 'O';
      if (evaluateBoard(next).winner === 'O') return idx;
    }
    for (const idx of emptyIndices) {
      const next = [...board];
      next[idx] = 'X';
      if (evaluateBoard(next).winner === 'X') return idx;
    }
    if (board[4] === null) return 4;
    return emptyIndices[0];
  }

  const copy = [...board];
  let bestScore = -Infinity;
  let bestMove = emptyIndices[0];

  for (const idx of emptyIndices) {
    copy[idx] = 'O';
    const score = minimax(copy, false, 0);
    copy[idx] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = idx;
    }
  }
  return bestMove;
}

export interface MemoryCardItem {
  id: string;
  symbolKey: string;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MEMORY_SYMBOLS: ReadonlyArray<{ symbolKey: string; label: string }> = [
  { symbolKey: 'llm', label: 'LLM' },
  { symbolKey: 'sql', label: 'SQL' },
  { symbolKey: 'java', label: 'Java' },
  { symbolKey: 'mern', label: 'MERN' },
  { symbolKey: 'cnn', label: 'CNN' },
  { symbolKey: 'api', label: 'API' },
];

export function createMemoryDeck(seedFn: () => number = Math.random): MemoryCardItem[] {
  const paired: MemoryCardItem[] = [];
  for (const item of MEMORY_SYMBOLS) {
    paired.push({
      id: `${item.symbolKey}-a`,
      symbolKey: item.symbolKey,
      label: item.label,
      isFlipped: false,
      isMatched: false,
    });
    paired.push({
      id: `${item.symbolKey}-b`,
      symbolKey: item.symbolKey,
      label: item.label,
      isFlipped: false,
      isMatched: false,
    });
  }
  for (let i = paired.length - 1; i > 0; i--) {
    const j = Math.floor(seedFn() * (i + 1));
    [paired[i], paired[j]] = [paired[j], paired[i]];
  }
  return paired;
}

export function isDeckComplete(deck: readonly MemoryCardItem[]): boolean {
  return deck.length > 0 && deck.every((card) => card.isMatched);
}
