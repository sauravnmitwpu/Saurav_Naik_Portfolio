import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_DATA, SKILL_GROUPS } from '../data/portfolioData';
import {
  createMemoryDeck,
  evaluateBoard,
  filterProjects,
  filterSkillGroups,
  getBestAiMove,
  isDeckComplete,
  isSafeExternalUrl,
  validateContactForm,
  type CellValue,
} from './portfolioLogic';

test('filterProjects returns all items for All and narrows strictly by category', () => {
  const all = filterProjects(PROJECTS_DATA, 'All');
  assert.equal(all.length, PROJECTS_DATA.length);

  const aiOnly = filterProjects(PROJECTS_DATA, 'AI & LLMs');
  assert.ok(aiOnly.length >= 2);
  assert.ok(aiOnly.every((item) => item.category === 'AI & LLMs'));
});

test('filterSkillGroups narrows groups cleanly by domain', () => {
  const oracle = filterSkillGroups(SKILL_GROUPS, 'Data & Oracle EBS');
  assert.equal(oracle.length, 1);
  assert.equal(oracle[0].id, 'data-oracle');
});

test('validateContactForm rejects invalid inputs and accepts clean submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Ananya Deshmukh',
    email: 'ananya@example.com',
    subject: 'Collaboration Inquiry',
    message: 'Would love to discuss an AI and Spring Boot architecture role.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('isSafeExternalUrl permits http/https and rejects javascript protocol', () => {
  assert.equal(isSafeExternalUrl('https://www.linkedin.com/in/sauravnaik/'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('not-a-url'), false);
});

test('evaluateBoard detects horizontal winner and draw accurately', () => {
  const winBoard: CellValue[] = ['X', 'X', 'X', 'O', 'O', null, null, null, null];
  const win = evaluateBoard(winBoard);
  assert.equal(win.winner, 'X');
  assert.deepEqual(win.line, [0, 1, 2]);

  const drawBoard: CellValue[] = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
  assert.equal(evaluateBoard(drawBoard).winner, 'draw');
});

test('getBestAiMove blocks immediate winning move and takes winning square', () => {
  const blockBoard: CellValue[] = ['X', 'X', null, null, 'O', null, null, null, null];
  assert.equal(getBestAiMove(blockBoard, 'master'), 2);

  const winBoard: CellValue[] = ['O', 'O', null, 'X', 'X', null, null, null, null];
  assert.equal(getBestAiMove(winBoard, 'master'), 2);
});

test('createMemoryDeck generates 12 paired cards and detects completion', () => {
  const deck = createMemoryDeck(() => 0.42);
  assert.equal(deck.length, 12);
  assert.equal(isDeckComplete(deck), false);
  const completed = deck.map((card) => ({ ...card, isMatched: true }));
  assert.equal(isDeckComplete(completed), true);
});
