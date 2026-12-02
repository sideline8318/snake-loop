# 测试报告

- Activity ID: `32673a96-5c85-4ee3-9231-f813dc4a5aa5`
- 输入清单 SHA-256: `48de8804a035736a2e2937c467e178bb05080222cb057079efb557a475a7a10c`
- 上游 release candidate SHA-256: `38e7b500640d7c5bc613f074983fb7a26a5fffc6a654d785e230ed4d437adc9c`
- 上游 Git 提交: `62de0786e27e7810a0a5d754363e69eb39dd027f`
- 使用 skill: `无`（实际可用 skill 仅 `customize-opencode`，与测试职责无关）
- 容器化豁免: 交付物为 `dist/` 纯静态资源，无常驻运行时、服务端、数据库或数据卷。

## 验收结论

验收标准 `218b3a02-dcae-4dbd-932e-4ed6f63f1270` 通过。真实浏览器对局覆盖昵称录入、真实吃食得分、键盘方向输入、碰撞结算、昵称片段筛选、无匹配空态、清空恢复完整排名与重开清理。筛选忽略英文大小写和查询词首尾空白，仅匹配昵称；筛选结果保留原昵称、真实得分、原始名次及原始顺序。

## 检查证据

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| 静态检查 | `npm run lint` | 通过 |
| 类型检查 | `npm run typecheck` | 通过 |
| 单元测试 | `npm test` | 6 个文件、65 项全部通过 |
| 静态构建 | `npm run build` | 通过；生成 `dist/legacy-snake/` 与 `dist/three-match/` |
| 黑盒测试 | `npm run test:e2e` | 51 项全部通过 |
| 浏览器验收 | `npm run test:browser` | Chromium 1 项通过 |

## 制品身份

- 三消发布 bundle SHA-256: `28d10cfd0d3c8db0c8d963e2f06cb97004b90c83f24e3376f8c0e64009889a69`
- 三消发布 CSS SHA-256: `e8ed662f91d3dcaaae5ff008968e5cfdbb52f6d698a0ccf6892e1a30822d9ade`
- release candidate 由本报告提交后的远程 Git HEAD 标识。

## 环境说明

首次并行运行黑盒测试与浏览器测试时，浏览器预构建重写 `dist/`，造成黑盒身份检查读取构建中间态。最终验证采用严格串行顺序 `npm run build && npm run test:e2e && npm run test:browser`，黑盒 51 项及浏览器 1 项全部通过。首次浏览器启动发现运行库缺失，安装 Playwright Chromium 及其系统运行库后复测通过。
