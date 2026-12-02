# 开发测试报告：结算排名昵称定位浏览器门禁整改

## 制品元数据

- Activity ID：`9f898957-d6e7-42c8-b296-7a42c5f24d5d`
- Workflow ID：`c1c758ea-35b8-474f-843b-d4c6f72cd052`
- 输入清单 SHA-256：`cfb5e052c8a7ff5cb7bae82f301770e91d0dad5bb8ab83ace7bb15919e130488`
- 上游技术设计 SHA-256：`24f9388638b3fad1660dde21024cf8b5d5780ccb064d4deadb513c8a84ca7816`
- 重跑父制品 SHA-256：`b05cb6be8594925394fd058c4dc9550df189352a62647caf319836ce3d1de34a`、`a8b428bcac6933e93b538eca266c1b129713b280845db86730a16c8e197393cf`、`792d6e3fabccdf806598fadad6d80bbe4d6d0c7a0f9ae76ac7f655ded5b88874`
- 执行 skill：无匹配 skill；当前实际可用 skill 仅 `customize-opencode`
- 容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时

## 整改范围

保留提交 `9e0bd430bb2096026a6b42bddc4a97c9e77e8e2d` 的实现与既有测试，新增 Playwright 真实桌面 Chromium E2E。测试通过真实 DOM 输入昵称、点击开局、真实引擎循环吃食计分、撞墙结束、结算筛选、清空和重开；初始化脚本仅固定 `Math.random` 食物序列，未写入昵称、得分、排名或引擎状态。

## 检查结果

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| lint | `npm run lint` | 通过，退出码 0 |
| typecheck | `npm run typecheck` | 通过，退出码 0 |
| unit tests | `npm test` | 通过，6 文件、65 测试 |
| black-box tests | `npm run test:e2e` | 通过，51 测试 |
| build | `npm run build` | 通过，生成 `dist/legacy-snake/` 与 `dist/three-match/` |
| browser E2E | `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/root/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome npm run test:browser` | 通过，1 测试，退出码 0 |

## 浏览器证据

- 测试：`tests/browser/settlement-ranking.spec.js`
- 配置：`playwright.config.js`
- Trace：`test-results/browser/settlement-ranking-真实对局结算支持昵称筛选、空态、清空与重开/trace.zip`
- 截图：`test-results/browser/settlement-ranking-真实对局结算支持昵称筛选、空态、清空与重开/settlement-ranking.png`
- JSON：`test-results/browser-results.json`
- 真实得分和名次：`ALISON` 10 分、第 1 名；`Alice` 0 分、第 2 名
- 验收标准：昵称片段筛选、忽略英文大小写、查询首尾空白规范化、空查询恢复、无匹配空态、原始名次保持均已覆盖
