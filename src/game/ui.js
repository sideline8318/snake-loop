import { SCENES } from './config.js';
import { loadHighScore, saveHighScore } from './storage.js';
import { createSettlementRanking, filterSettlementRanking } from './ranking.js';

export class UI {
  constructor({ engine, dom }) {
    this.engine = engine;
    this.dom = dom;
    this.highScore = loadHighScore();
    this.players = null;
    this.settlementRanking = [];
    this.rankingQuery = '';
  }

  init() {
    const { pauseBtn, restartBtn, playBtn, playAgainBtn, gameOverModal } = this.dom;
    pauseBtn.addEventListener('click', () => this.togglePause());
    restartBtn.addEventListener('click', () => this.restart());
    playBtn.addEventListener('click', () => this.startGame());
    playAgainBtn.addEventListener('click', () => this.startGame());
    gameOverModal.addEventListener('click', (event) => {
      if (event.target === gameOverModal) this.startGame();
    });
    this.dom.rankingQuery.addEventListener('input', (event) => {
      this.rankingQuery = event.target.value;
      this.renderSettlementRanking();
    });
    this.refreshScores();
  }

  startGame() {
    this.players = {
      player1: this.readNickname(this.dom.player1Nickname, '玩家 1'),
      player2: this.readNickname(this.dom.player2Nickname, '玩家 2'),
    };
    this.settlementRanking = [];
    this.rankingQuery = '';
    this.dom.rankingQuery.value = '';
    this.renderSettlementRanking();
    this.engine.start();
    this.dom.gameOverModal.classList.remove('show');
    this.dom.gameOverModal.classList.add('hidden');
    this.dom.menuScreen.classList.add('hidden');
    this.dom.pauseBtn.textContent = '暂停';
    this.refreshScores();
  }

  togglePause() {
    const { engine } = this;
    if (engine.scene === SCENES.PLAYING) {
      engine.pause();
      this.dom.pauseBtn.textContent = '继续';
    } else if (engine.scene === SCENES.PAUSED) {
      engine.resume();
      this.dom.pauseBtn.textContent = '暂停';
    }
  }

  restart() {
    this.engine.resetState();
    this.engine.toMenu();
    this.dom.gameOverModal.classList.remove('show');
    this.dom.gameOverModal.classList.add('hidden');
    this.dom.menuScreen.classList.remove('hidden');
    this.players = null;
    this.settlementRanking = [];
    this.rankingQuery = '';
    this.dom.rankingQuery.value = '';
    this.renderSettlementRanking();
    this.dom.pauseBtn.textContent = '暂停';
    this.refreshScores();
  }

  onGameOver() {
    this.dom.finalScore.textContent = String(this.engine.score);
    this.dom.finalLevel.textContent = String(this.engine.level);
    if (this.dom.finalWinner) this.dom.finalWinner.textContent = this.engine.winner || '对战结束';
    if (this.dom.finalReason) this.dom.finalReason.textContent = `结束原因：${this.engine.collisionReason || '比赛结束'}`;
    this.settlementRanking = createSettlementRanking(this.players, this.engine.scores);
    this.renderSettlementRanking();
    if (this.engine.score > this.highScore) {
      this.highScore = saveHighScore(this.engine.score);
      this.dom.recordBadge.classList.remove('hidden');
    } else {
      this.dom.recordBadge.classList.add('hidden');
    }
    this.dom.gameOverModal.classList.remove('hidden');
    this.dom.gameOverModal.classList.add('show');
    this.dom.pauseBtn.textContent = '暂停';
  }

  refreshScores() {
    const { engine, dom } = this;
    dom.score.textContent = String(engine.score);
    dom.level.textContent = String(engine.level);
    dom.highScore.textContent = String(this.highScore);
    if (dom.player1Score) dom.player1Score.textContent = String(engine.scores.player1);
    if (dom.player2Score) dom.player2Score.textContent = String(engine.scores.player2);
  }

  readNickname(input, fallback) {
    return String(input.value ?? '').trim() || fallback;
  }

  renderSettlementRanking() {
    const visibleRanking = filterSettlementRanking(this.settlementRanking, this.rankingQuery);
    const rows = visibleRanking.map((entry) => {
      const row = document.createElement('li');
      row.className = 'ranking-row';

      const rank = document.createElement('span');
      rank.className = 'ranking-position';
      rank.textContent = `第 ${entry.originalRank} 名`;

      const nickname = document.createElement('strong');
      nickname.className = 'ranking-nickname';
      nickname.textContent = entry.nickname;

      const score = document.createElement('span');
      score.className = 'ranking-score';
      score.textContent = `${entry.score} 分`;

      row.append(rank, nickname, score);
      return row;
    });
    this.dom.settlementRanking.replaceChildren(...rows);

    const hasRanking = this.settlementRanking.length > 0;
    this.dom.rankingEmptyState.textContent = hasRanking ? '未找到匹配玩家' : '暂无排名';
    this.dom.rankingEmptyState.classList.toggle('hidden', visibleRanking.length > 0);
  }
}
