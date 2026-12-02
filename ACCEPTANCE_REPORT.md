# 验收报告：结算排名昵称定位体验

- Activity ID：`56a26bec-fdd3-472e-8ad4-8dfaa4f0a43b`
- Activity Key：`acceptance.work.1`
- Stage Run ID：`88c0a741-3472-40d8-806c-422c1cdc9faf`
- Workflow ID：`c1c758ea-35b8-474f-843b-d4c6f72cd052`
- 输入清单 SHA-256：`04c56a77967486731cadebd3fe26d2aff6f000ca1238fba5bfec52db7f345dac`
- 上游 release candidate SHA-256：`5a278dbe277c06ea58258f7b2fc877a907b1d945e642104ed260d3e8204bc4ac`
- 上游 deployment record SHA-256：`38732edfc89c59fcacff50f601c754610bdaf464cf1dbc4d680b07e2f4040f02`
- 被验收上游 Git 提交：`ca83807f4cc119754b7b776ac0c6db370b1ac682`
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与验收职责无关。

## 验收结论

本次验收未通过。补充材料将稳定入口 `https://web-6fa21a8c.apps.side419.cn/legacy-snake/` 的 active revision 精确绑定到 `ca83807f4cc119754b7b776ac0c6db370b1ac682`，发布环境绑定成立。

真实桌面 Chromium 在该功能路径实际渲染三消，未出现贪吃蛇昵称输入与结算排名流程，截图证据为 `publication-acceptance-20261203/step01-inspect-any.png`。本次直接 HTTPS 探测进一步返回 HTTP 404。唯一必选验收标准 `218b3a02-dcae-4dbd-932e-4ed6f63f1270` 无法执行，判定为未通过。

## 验收标准核对

验收标准：结算排名加载后，输入昵称片段只显示匹配玩家的昵称、得分和名次；清空查询恢复完整排名，无匹配时显示明确空态，且不改变原始名次。

仓库中的 `tests/browser/settlement-ranking.spec.js` 覆盖真实昵称输入、真实吃食计分、键盘方向输入、碰撞结束、大小写不敏感片段筛选、空态、清空恢复和原始名次保持。上游部署记录声明该 Chromium 测试通过。稳定发布入口的真实页面身份与目标功能不一致，因此仓库测试无法替代发布后业务验收。

## 发布环境绑定

- `publication_entry_uri`：`https://web-6fa21a8c.apps.side419.cn/legacy-snake/`。
- active revision：`ca83807f4cc119754b7b776ac0c6db370b1ac682`。
- 绑定证据：owner API `app-publications` 回读 publication `2684ed72-f2ae-479b-983d-8686f5f34a55`，`latest_build` 为 active，active revision SHA 精确匹配候选。
- 浏览器证据：真实桌面 Chromium 在功能路径渲染三消，截图 `publication-acceptance-20261203/step01-inspect-any.png`。
- HTTP 复核：`2026-12-03` 直接请求该 HTTPS URL 返回 HTTP 404。
- 容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时、服务端、数据库或数据卷。

## 本次检查结果

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| release_environment_bound | 通过 | 稳定 HTTPS URL 与 active revision `ca83807` 精确绑定 |
| acceptance_criteria_passed | 失败 | 真实 Chromium 渲染三消且本次 HTTPS 探测为 404，目标昵称与结算流程不可用 |
| `npm run lint` | 环境阻断 | `eslint: not found` |
| `npm run typecheck` | 环境阻断 | `tsc: not found` |
| `npm test` | 环境阻断 | `vitest: not found` |
| `npm run test:e2e` | 环境阻断 | `Cannot find module 'jsdom'`，7 个测试文件均未启动 |

## 准出条件

1. 修正稳定入口的静态路由或发布根，使 `/legacy-snake/` 渲染贪吃蛇应用。
2. 回读 active revision 与部署文件，确认功能路径资源来自修正后的候选。
3. 在稳定入口通过 Chromium 执行真实用户路径验收，并保存筛选、空态、清空恢复和原始名次保持证据。
4. 在依赖完整的可复现环境重新执行质量门禁。
