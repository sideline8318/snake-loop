// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { UI } from '../../src/game/ui.js';
import { Engine } from '../../src/game/engine.js';
import { SCENES } from '../../src/game/config.js';

function classListSpy() {
  const calls = [];
  return {
    calls,
    contains() {
      return false;
    },
    add(name) {
      calls.push(['add', name]);
    },
    remove(name) {
      calls.push(['remove', name]);
    },
    toggle(name, force) {
      calls.push(['toggle', name, force]);
    },
  };
}

function makeDomStub() {
  return {
    score: { textContent: '0' },
    level: { textContent: '1' },
    highScore: { textContent: '0' },
    pauseBtn: { textContent: '暂停', addEventListener() {} },
    restartBtn: { addEventListener() {} },
    playBtn: { addEventListener() {} },
    playAgainBtn: { addEventListener() {} },
    gameOverModal: { classList: classListSpy(), addEventListener() {} },
    menuScreen: { classList: classListSpy() },
    recordBadge: { classList: classListSpy() },
    finalScore: { textContent: '0' },
    finalLevel: { textContent: '1' },
    finalReason: { textContent: '' },
    player1Nickname: { value: '玩家 1' },
    player2Nickname: { value: '玩家 2' },
    rankingQuery: { value: '', addEventListener() {} },
    settlementRanking: document.createElement('ol'),
    rankingEmptyState: { textContent: '', classList: classListSpy() },
  };
}

beforeEach(() => {
  localStorage.clear();
});

describe('UI game-over flow [regression for bug B: finalScore/finalLevel wired into DOM map]', () => {
  it('a new record renders final score/level, shows modal + badge and persists', () => {
    const engine = new Engine();
    Object.assign(engine, { scene: SCENES.GAME_OVER, score: 130, level: 2, collisionReason: '撞墙' });
    const dom = makeDomStub();
    const ui = new UI({ engine, dom });
    ui.highScore = 0;

    expect(() => ui.onGameOver()).not.toThrow();

    expect(dom.finalScore.textContent).toBe('130');
    expect(dom.finalLevel.textContent).toBe('2');
    expect(dom.finalReason.textContent).toBe('结束原因：撞墙');
    ui.refreshScores();
    expect(dom.highScore.textContent).toBe('130');
    expect(localStorage.getItem('snake-loop-high-score')).toBe('130');
    expect(dom.gameOverModal.classList.calls).toContainEqual(['add', 'show']);
    expect(dom.recordBadge.classList.calls).toContainEqual(['remove', 'hidden']);
    expect(dom.pauseBtn.textContent).toBe('暂停');
  });

  it('a non-record game over hides the badge and keeps the stored high score', () => {
    const engine = new Engine();
    Object.assign(engine, { scene: SCENES.GAME_OVER, score: 5, level: 1 });
    localStorage.setItem('snake-loop-high-score', '100');
    const dom = makeDomStub();
    const ui = new UI({ engine, dom });
    ui.highScore = 100;

    expect(() => ui.onGameOver()).not.toThrow();

    expect(dom.finalScore.textContent).toBe('5');
    expect(dom.recordBadge.classList.calls).toContainEqual(['add', 'hidden']);
    expect(localStorage.getItem('snake-loop-high-score')).toBe('100');
    ui.refreshScores();
    expect(dom.highScore.textContent).toBe('100');
  });

  it('startGame resets the modal/menu state and scene', () => {
    const engine = new Engine();
    const dom = makeDomStub();
    const ui = new UI({ engine, dom });
    ui.init();
    ui.startGame();
    expect(engine.scene).toBe(SCENES.PLAYING);
    expect(dom.gameOverModal.classList.calls).toContainEqual(['add', 'hidden']);
    expect(dom.menuScreen.classList.calls).toContainEqual(['add', 'hidden']);
    expect(dom.pauseBtn.textContent).toBe('暂停');
  });

  it('captures nicknames and filters the frozen ranking without changing original rank', () => {
    const engine = new Engine();
    const dom = makeDomStub();
    dom.player1Nickname.value = '  ALISON  ';
    dom.player2Nickname.value = 'Alice';
    const ui = new UI({ engine, dom });

    ui.startGame();
    engine.scores = { player1: 100, player2: 80 };
    engine.score = 180;
    ui.onGameOver();

    expect(ui.players).toEqual({ player1: 'ALISON', player2: 'Alice' });
    expect(dom.settlementRanking.children).toHaveLength(2);
    expect(dom.settlementRanking.children[1].textContent).toContain('第 2 名');
    expect(dom.settlementRanking.children[1].textContent).toContain('Alice');

    ui.rankingQuery = 'lice';
    ui.renderSettlementRanking();
    expect(dom.settlementRanking.children).toHaveLength(1);
    expect(dom.settlementRanking.textContent).toContain('第 2 名Alice80 分');

    ui.rankingQuery = 'missing';
    ui.renderSettlementRanking();
    expect(dom.settlementRanking.children).toHaveLength(0);
    expect(dom.rankingEmptyState.textContent).toBe('未找到匹配玩家');

    ui.rankingQuery = '';
    ui.renderSettlementRanking();
    expect(dom.settlementRanking.children).toHaveLength(2);
  });

  it('togglePause and restart drive scene transitions', () => {
    const engine = new Engine();
    engine.scene = SCENES.PLAYING;
    const dom = makeDomStub();
    const ui = new UI({ engine, dom });
    ui.init();
    ui.togglePause();
    expect(engine.scene).toBe(SCENES.PAUSED);
    expect(dom.pauseBtn.textContent).toBe('继续');
    ui.togglePause();
    expect(engine.scene).toBe(SCENES.PLAYING);
    expect(dom.pauseBtn.textContent).toBe('暂停');
    ui.restart();
    expect(engine.scene).toBe(SCENES.MENU);
  });
});
