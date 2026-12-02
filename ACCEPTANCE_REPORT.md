# 验收报告：结算排名昵称定位体验

- Activity ID：`0f53c7e2-1b47-447f-9267-808a6f3055bd`
- Activity Key：`acceptance.work.1`
- Stage Run ID：`09410b37-5897-488a-95cb-8fd80211bcf5`
- Workflow ID：`c1c758ea-35b8-474f-843b-d4c6f72cd052`
- 输入清单 SHA-256：`2e5b69b34f2f8a60fb85c4dd09a461480df6324611f93feec6e3e3db38ca6f02`
- 上游 release candidate SHA-256：`edb6c5a203115398b2cbcb21e9cfc6cf37cd495fd43f2cf2d2340c0419b2d37f`
- 上游 deployment record SHA-256：`53f821ba893ef0663084c66e3b9b780a8178218eabcf3a2679d8be9575517d43`
- 被验收上游 Git 提交：`3a0e7430ae75745fef3c7732f0c9d968b279f316`
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与验收职责无关。

## 验收结论

本次验收未通过。交付摘要沿用的稳定 HTTPS 入口 `https://web-6fa21a8c.apps.side419.cn/legacy-snake/` 当前返回 HTTP 404，发布根 `https://web-6fa21a8c.apps.side419.cn/` 同样返回 HTTP 404。当前入口未呈现可执行的贪吃蛇应用，无法完成发布后真实用户路径验收。

唯一必选验收标准 `218b3a02-dcae-4dbd-932e-4ed6f63f1270` 判定失败。仓库实现和上游部署记录包含本地 Chromium 通过证据，稳定发布入口的真实可用性仍是最终验收的必要条件。

## 验收标准核对

验收标准：结算排名加载后，输入昵称片段只显示匹配玩家的昵称、得分和名次；清空查询恢复完整排名，无匹配时显示明确空态，且不改变原始名次。

仓库中的 `tests/browser/settlement-ranking.spec.js` 覆盖真实昵称输入、真实吃食计分、键盘方向输入、碰撞结束、忽略大小写的昵称片段筛选、空态、清空恢复和原始名次保持。上游部署记录声明该 Chromium 测试通过。稳定入口返回 404，页面无法加载，筛选、空态、清空恢复和原始名次保持均无法在 publication 上执行。

## 发布环境绑定

- `publication_entry_uri`：`https://web-6fa21a8c.apps.side419.cn/legacy-snake/`。
- 稳定入口探测：2026-12-03 使用 `curl --location --max-time 30` 请求功能路径，返回 HTTP 404。
- 发布根探测：2026-12-03 使用同一方式请求 `/`，返回 HTTP 404。
- 候选绑定：上游 release candidate 指向提交 `3a0e7430ae75745fef3c7732f0c9d968b279f316`，远端工作分支 HEAD 与其一致；当前稳定入口未提供可回读的应用资源，因此无法证明 active publication 已更新到该候选。
- 浏览器验收：当前 Runner 未提供 Chromium/Chrome 可执行文件，项目 Playwright 依赖亦未安装；稳定入口 HTTP 404 已先行阻断页面用户路径。
- 容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时、服务端、数据库或数据卷。

## 本次检查结果

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| release_environment_bound | 失败 | 稳定 HTTPS 功能路径与发布根均返回 404，无法将在线资源绑定到候选提交 `3a0e743` |
| acceptance_criteria_passed | 失败 | publication 页面无法加载，唯一必选标准的真实用户路径无法执行 |
| git_commit_pushed | 待本报告提交后确认 | 本报告与阶段 release candidate 将产生并推送新提交 |
| `npm run lint` | 环境阻断 | `eslint: not found` |
| `npm run typecheck` | 环境阻断 | `tsc: not found` |
| `npm test` | 环境阻断 | `vitest: not found` |
| `npm run test:e2e` | 环境阻断 | `Cannot find module 'jsdom'`，7 个测试文件均未启动 |
| 真实 Chromium publication 验收 | 环境与入口双重阻断 | Runner 无浏览器可执行文件，稳定 HTTPS 入口返回 404 |

## 准出条件

1. 将提交 `3a0e7430ae75745fef3c7732f0c9d968b279f316` 构建产物发布到稳定入口并恢复 HTTPS 200。
2. 回读 active revision 与在线静态资源摘要，确认 publication 精确绑定到候选提交。
3. 在稳定入口使用真实 Chromium 完成昵称筛选、无匹配空态、清空恢复和原始名次保持验收。
4. 在依赖完整的可复现环境重新执行质量门禁。
