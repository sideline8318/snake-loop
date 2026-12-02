import { describe, expect, it } from 'vitest';
import {
  createSettlementRanking,
  filterSettlementRanking,
  normalizeRankingQuery,
} from '../../src/game/ranking.js';

describe('settlement ranking', () => {
  it('sorts real scores and preserves stable competition ranks', () => {
    const players = { player1: 'Alice', player2: 'ALISON' };
    const scores = { player1: 80, player2: 100 };
    const ranking = createSettlementRanking(players, scores);

    expect(ranking).toEqual([
      { playerId: 'player2', nickname: 'ALISON', score: 100, originalRank: 1 },
      { playerId: 'player1', nickname: 'Alice', score: 80, originalRank: 2 },
    ]);
    expect(players).toEqual({ player1: 'Alice', player2: 'ALISON' });
    expect(scores).toEqual({ player1: 80, player2: 100 });
  });

  it('gives tied players the same rank in original player order', () => {
    expect(createSettlementRanking(
      { player1: 'A', player2: 'B' },
      { player1: 10, player2: 10 }
    ).map(({ playerId, originalRank }) => ({ playerId, originalRank }))).toEqual([
      { playerId: 'player1', originalRank: 1 },
      { playerId: 'player2', originalRank: 1 },
    ]);
  });

  it('matches nickname fragments case-insensitively without matching scores', () => {
    const ranking = createSettlementRanking(
      { player1: 'ALISON', player2: 'Alice' },
      { player1: 100, player2: 80 }
    );

    expect(normalizeRankingQuery('  ALi  ')).toBe('ali');
    expect(filterSettlementRanking(ranking, 'ali')).toHaveLength(2);
    expect(filterSettlementRanking(ranking, 'lice')).toEqual([ranking[1]]);
    expect(filterSettlementRanking(ranking, '100')).toEqual([]);
    expect(filterSettlementRanking(ranking, 'missing')).toEqual([]);
    expect(filterSettlementRanking(ranking, '   ')).toEqual(ranking);
  });
});
