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

本次验收未通过。交付摘要与部署记录均未提供 `publication_entry_uri`，且部署记录明确声明未触发项目流水线、未连接目标机器。验收无法绑定完整稳定的 HTTPS access URL，也无法在该入口执行真实浏览器验收。

唯一必选验收标准 `218b3a02-dcae-4dbd-932e-4ed6f63f1270` 当前缺少规定入口上的运行证据，判定为未通过。

## 验收标准核对

验收标准：结算排名加载后，输入昵称片段只显示匹配玩家的昵称、得分和名次；清空查询恢复完整排名，无匹配时显示明确空态，且不改变原始名次。

仓库中的 `tests/browser/settlement-ranking.spec.js` 覆盖真实昵称输入、真实吃食计分、键盘方向输入、碰撞结束、大小写不敏感片段筛选、空态、清空恢复和原始名次保持。上游部署记录声明该 Chromium 测试通过。以上材料支持候选实现具备所需行为，但无法替代稳定 HTTPS 发布入口上的本次真实浏览器验收。

## 发布环境绑定

- `publication_entry_uri`：缺失。
- 稳定 HTTPS access URL：缺失。
- 上游部署说明：仅说明外部流程可从工作分支构建并托管 `dist/`。
- 容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时、服务端、数据库或数据卷。

## 本次检查结果

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| release_environment_bound | 失败 | 上游部署记录未提供 `publication_entry_uri`，并声明未执行外部部署 |
| acceptance_criteria_passed | 失败 | 无法在稳定 HTTPS 发布入口执行真实浏览器验收 |
| `npm run lint` | 环境阻断 | `eslint: not found` |
| `npm run typecheck` | 环境阻断 | `tsc: not found` |
| `npm test` | 环境阻断 | `vitest: not found` |
| `npm run test:e2e` | 环境阻断 | `Cannot find module 'jsdom'`，7 个测试文件均未启动 |

## 准出条件

1. 将精确候选 `ca83807f4cc119754b7b776ac0c6db370b1ac682` 发布到长期稳定 HTTPS 入口。
2. 在交付摘要中记录完整 `publication_entry_uri`。
3. 在该入口通过 Chromium 执行真实用户路径验收，并保存筛选、空态、清空恢复和原始名次保持证据。
4. 在依赖完整的可复现环境重新执行质量门禁。
