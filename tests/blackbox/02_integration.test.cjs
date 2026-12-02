'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createGameWindow,
  createStaticServer,
  lastHeadDraw,
  sleep,
  waitFor,
} = require('../blackbox/helpers.cjs');

let server;
const BASE = 'http://127.0.0.1:8541';

test.before(async () => {
  server = await createStaticServer(8541);
});

test.after(() => {
  if (server) server.close();
});

function press(dom, key) {
  dom.window.document.dispatchEvent(
    new dom.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  );
}

function headCell(dom, player = 'player1') {
  const canvas = dom.window.document.getElementById('gameCanvas');
  const colors = player === 'player2' ? ['#ffcf70'] : undefined;
  const r = lastHeadDraw(canvas._ctxLog, colors);
  if (!r) return null;
  return { x: (r.x - 1) / 24, y: (r.y - 1) / 24 };
}

function doc(dom) {
  return dom.window.document;
}

// The snake game now lives off the release root at /legacy-snake/;
// integration tests exercise it through that page while the root serves three-match.
function openSnake(extra = {}) {
  return createGameWindow({ base: BASE, page: 'legacy-snake/index.html', ...extra });
}

test('legacy snake page loads with all required controls and workflow markers', async () => {
  const dom = await openSnake();
  try {
    const { document } = dom.window;
    for (const id of [
      'gameCanvas',
      'score',
      'level',
      'highScore',
      'pauseBtn',
      'restartBtn',
      'playBtn',
      'playAgainBtn',
      'menuScreen',
      'gameOverModal',
      'recordBadge',
      'player1Nickname',
      'player2Nickname',
      'rankingQuery',
      'settlementRanking',
      'rankingEmptyState',
    ]) assert.ok(document.getElementById(id), 'missing #' + id);
    assert.ok(document.getElementById('gameCanvas') instanceof dom.window.HTMLCanvasElement);
    assert.match(document.title, /Web版多用户同屏贪吃蛇大战 · postdeploy 893a5b1f/);
    assert.match(document.querySelector('footer').textContent, /snake-loop-competition/);
    assert.match(
      document
        .querySelector('meta[name="workflow-marker"]')
        .getAttribute('content'),
      /结算排名昵称定位 \| workflow c1c758ea-35b8-474f-843b-d4c6f72cd052/
    );
  } finally {
    dom.window.close();
  }
});

test('settlement nickname filter preserves real score and original rank', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('player1Nickname').value = 'ALISON';
    d.getElementById('player2Nickname').value = 'Alice';
    d.getElementById('playBtn').click();

    const ended = await waitFor(() => d.getElementById('gameOverModal').classList.contains('show'), {
      timeout: 5000,
    });
    assert.equal(ended, true, 'real game loop must reach settlement');

    const fullRows = [...d.querySelectorAll('#settlementRanking .ranking-row')];
    assert.equal(fullRows.length, 2);
    assert.match(fullRows[0].textContent, /第 1 名/);
    assert.match(fullRows[0].textContent, /ALISON/);
    assert.match(fullRows[0].textContent, /0 分/);
    assert.match(fullRows[1].textContent, /第 1 名/);
    assert.match(fullRows[1].textContent, /Alice/);

    const query = d.getElementById('rankingQuery');
    query.value = 'lice';
    query.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
    const filteredRows = [...d.querySelectorAll('#settlementRanking .ranking-row')];
    assert.equal(filteredRows.length, 1);
    assert.match(filteredRows[0].textContent, /第 1 名Alice0 分/);

    query.value = '100';
    query.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
    assert.equal(d.querySelectorAll('#settlementRanking .ranking-row').length, 0);
    assert.equal(d.getElementById('rankingEmptyState').textContent, '未找到匹配玩家');

    query.value = '';
    query.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
    assert.equal(d.querySelectorAll('#settlementRanking .ranking-row').length, 2);
  } finally {
    dom.window.close();
  }
});

test('menu is the initial screen; HUD defaults 0/1/0', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    assert.equal(d.getElementById('menuScreen').classList.contains('hidden'), false);
    assert.equal(d.getElementById('gameOverModal').classList.contains('show'), false);
    assert.ok(d.getElementById('recordBadge').classList.contains('hidden'));
    assert.equal(d.getElementById('score').textContent, '0');
    assert.equal(d.getElementById('level').textContent, '1');
    assert.equal(d.getElementById('highScore').textContent, '0');
  } finally {
    dom.window.close();
  }
});

test('start game hides menu and begins loop', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    assert.ok(d.getElementById('menuScreen').classList.contains('hidden'));
    const c = await waitFor(() => headCell(dom));
    assert.ok(c && c.y === 10 && c.x >= 10);
    assert.equal(d.getElementById('pauseBtn').textContent, '暂停');
  } finally {
    dom.window.close();
  }
});

test('arrow keys steer (ArrowUp -> head y decreases)', async () => {
  const dom = await openSnake();
  try {
    doc(dom).getElementById('playBtn').click();
    await waitFor(() => headCell(dom));
    const before = headCell(dom);
    press(dom, 'ArrowUp');
    const after = await waitFor(() => {
      const c = headCell(dom);
      return c && c.y < before.y ? c : null;
    });
    assert.ok(after && after.x === before.x && after.y === before.y - 1);
  } finally {
    dom.window.close();
  }
});

test('screen direction buttons steer player one', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    await waitFor(() => headCell(dom));
    const before = headCell(dom);
    d.querySelector('[data-direction="up"]').dispatchEvent(
      new dom.window.Event('pointerdown', { bubbles: true, cancelable: true })
    );
    const after = await waitFor(() => {
      const c = headCell(dom);
      return c && c.y < before.y ? c : null;
    });
    assert.ok(after && after.x === before.x && after.y === before.y - 1);
  } finally {
    dom.window.close();
  }
});

test('WASD keys steer correctly [regression: bug A fixed]', async () => {
  const cases = [
    { key: 'w', expect: (before, after) => after.y === before.y - 1 && after.x === before.x },
    { key: 's', expect: (before, after) => after.y === before.y + 1 && after.x === before.x },
  ];
  for (const { key, expect } of cases) {
      const dom = await openSnake();
      try {
        doc(dom).getElementById('playBtn').click();
        await waitFor(() => headCell(dom, 'player2'));
        const before = headCell(dom, 'player2');
        press(dom, key);
        const after = await waitFor(() => {
          const c = headCell(dom, 'player2');
          return c && (c.x !== before.x || c.y !== before.y) ? c : null;
        });
        assert.ok(after, 'w/s should move player two within a tick');
        const ok = expect(before, after);
        assert.ok(ok, `key ${key} should move head from (${before.x},${before.y}) to (${after.x},${after.y})`);
      } finally {
      dom.window.close();
    }
  }
});

test('a keeps player two moving left and reverse d is rejected [regression: bug A fixed]', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    await waitFor(() => headCell(dom, 'player2'));
    const before = headCell(dom, 'player2');
    press(dom, 'a');
    const after = await waitFor(() => {
      const c = headCell(dom, 'player2');
      return c && c.x < before.x ? c : null;
    });
    assert.ok(after, 'a should move player two left');
    const reversed = headCell(dom, 'player2');
    press(dom, 'd');
    await sleep(160);
    const afterReverseAttempt = headCell(dom, 'player2');
    assert.ok(afterReverseAttempt.x < reversed.x, 'd should not reverse player two into itself');
  } finally {
    dom.window.close();
  }
});

test('pause/resume toggles label and freezes movement', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    await waitFor(() => headCell(dom));
    d.getElementById('pauseBtn').click();
    assert.equal(d.getElementById('pauseBtn').textContent, '继续');
    await sleep(400);
    const frozen = headCell(dom);
    await sleep(400);
    assert.deepEqual(headCell(dom), frozen, 'no movement while paused');
    d.getElementById('pauseBtn').click();
    assert.equal(d.getElementById('pauseBtn').textContent, '暂停');
  } finally {
    dom.window.close();
  }
});

test('wall collision shows game-over modal with final score; play-again resets [regression: bug B fixed]', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    await waitFor(() => headCell(dom));
    press(dom, 'ArrowUp');
    const shown = await waitFor(() => {
      const m = d.getElementById('gameOverModal');
      return m.classList.contains('show') ? m : null;
    });
    assert.ok(shown, 'game-over modal must appear (bug B fix)');
    assert.ok(Number.isFinite(Number(d.getElementById('finalScore').textContent)));
    assert.ok(Number(d.getElementById('finalLevel').textContent) >= 1);
    d.getElementById('playAgainBtn').click();
    assert.ok(!d.getElementById('gameOverModal').classList.contains('show'));
    assert.ok(d.getElementById('menuScreen').classList.contains('hidden'));
    assert.equal(d.getElementById('score').textContent, '0');
  } finally {
    dom.window.close();
  }
});

test('restart button returns to menu', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    await waitFor(() => headCell(dom));
    press(dom, 'ArrowUp');
    await waitFor(() => {
      const m = d.getElementById('gameOverModal');
      return m.classList.contains('show') ? m : null;
    });
    d.getElementById('restartBtn').click();
    assert.ok(!d.getElementById('menuScreen').classList.contains('hidden'));
    assert.ok(!d.getElementById('gameOverModal').classList.contains('show'));
    assert.equal(d.getElementById('score').textContent, '0');
  } finally {
    dom.window.close();
  }
});

test('eating raises score/level, records and persists the new high score end-to-end', async () => {
  const foodQueue = [];
  for (let k = 0; k < 20; k++) foodQueue.push((211 + k) / 400);
  const dom = await openSnake({ mathRandom: foodQueue });
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    const leveled = await waitFor(() => {
      const lvl = Number(d.getElementById('level').textContent);
      return lvl >= 2 ? lvl : null;
    });
    assert.ok(leveled, 'level should reach 2 after 5 foods');
    const shown = await waitFor(() =>
      d.getElementById('gameOverModal').classList.contains('show')
        ? d.getElementById('gameOverModal')
        : null
    );
    assert.ok(shown, 'game over after reaching the right wall');
    const finalScore = Number(d.getElementById('finalScore').textContent);
    assert.ok(finalScore >= 50, 'final score reflects food eaten (' + finalScore + ')');
    assert.equal(
      Number(dom.window.localStorage.getItem('snake-loop-high-score')),
      finalScore,
      'high score persisted'
    );
    assert.equal(d.getElementById('highScore').textContent, String(finalScore));
    assert.ok(!d.getElementById('recordBadge').classList.contains('hidden'), 'record badge shown');
  } finally {
    dom.window.close();
  }
});

test('pre-existing high score restored on load', async () => {
  const dom = await openSnake({ localStorageSeed: { 'snake-loop-high-score': 42 } });
  try {
    assert.equal(doc(dom).getElementById('highScore').textContent, '42');
  } finally {
    dom.window.close();
  }
});

test('space toggles pause and R restarts from keyboard', async () => {
  const dom = await openSnake();
  try {
    const d = doc(dom);
    d.getElementById('playBtn').click();
    await waitFor(() => headCell(dom));
    press(dom, ' ');
    assert.equal(d.getElementById('pauseBtn').textContent, '继续');
    press(dom, ' ');
    assert.equal(d.getElementById('pauseBtn').textContent, '暂停');
    press(dom, 'r');
    assert.ok(!d.getElementById('menuScreen').classList.contains('hidden'));
  } finally {
    dom.window.close();
  }
});
