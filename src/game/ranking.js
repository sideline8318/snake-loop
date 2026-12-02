const PLAYER_IDS = ['player1', 'player2'];

function safeScore(value) {
  const score = Number(value);
  return Number.isFinite(score) && score >= 0 ? Math.floor(score) : 0;
}

export function createSettlementRanking(players, scores) {
  const entries = PLAYER_IDS.map((playerId, index) => ({
    playerId,
    nickname: String(players?.[playerId] ?? `玩家 ${index + 1}`),
    score: safeScore(scores?.[playerId]),
    playerOrder: index,
  })).sort((left, right) => right.score - left.score || left.playerOrder - right.playerOrder);

  return entries.reduce((ranking, entry, index) => {
    const previous = ranking[index - 1];
    ranking.push({
      playerId: entry.playerId,
      nickname: entry.nickname,
      score: entry.score,
      originalRank: previous && entry.score === previous.score ? previous.originalRank : index + 1,
    });
    return ranking;
  }, []);
}

export function normalizeRankingQuery(query) {
  return String(query ?? '').trim().toLocaleLowerCase('en-US');
}

export function filterSettlementRanking(ranking, query) {
  const normalizedQuery = normalizeRankingQuery(query);
  if (!normalizedQuery) return [...ranking];
  return ranking.filter(({ nickname }) =>
    String(nickname).toLocaleLowerCase('en-US').includes(normalizedQuery)
  );
}
