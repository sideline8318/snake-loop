# 部署记录：结算排名稳定发布入口整改

- Activity ID：`0e7832f2-e4e4-49c4-87eb-405c89547dcd`
- Activity Key：`deployment.work.1`
- Stage Run ID：`50306dff-5669-4af3-9ca3-0e5d1442caa9`
- Workflow ID：`c1c758ea-35b8-474f-843b-d4c6f72cd052`
- 输入清单 SHA-256：`283dd81273065ab2f348f6f46d76f4bb9d8a9d886d9aa3bfc679978abc3d93b9`
- 上游 release candidate SHA-256：`20cff23dac5d4bd6d3c2538220c5cf8f8d6f1865aee0da1e1d52e9a957aa0792`
- 上游 test report SHA-256：`f6a3bc0a18d825efd9ecab1cdb4be34458f6d7122dd0bc8e04cb9acfb68c0e61`
- 被测上游 Git 提交：`66543dacf485a0b70595cd60f886f6d4033e8f40`
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与部署职责无关。

## 部署结论

本阶段修复发布根被三消构建覆盖的问题。`npm run build` 现在稳定生成贪吃蛇发布根 `dist/index.html`、兼容入口 `dist/legacy-snake/index.html` 和三消子路径 `dist/three-match/index.html`。外部流程可从工作分支构建并托管 `dist/`。

Loop 内仅推送可部署提交，项目流水线与目标机器由外部或人工触发。

容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时、服务端、数据库或数据卷，符合纯静态资源豁免条件。

## 部署说明定位

实际读取的部署说明和配置：

- `README.md`：声明使用 `npm run build` 生成 `dist/`，根路径呈现贪吃蛇，通过 `npm run preview` 在 `0.0.0.0:4173` 验证。
- `package.json`：声明 Vite 构建、测试和生产预览命令。
- `vite.config.js`：声明静态构建目录、资源目录、开发服务监听和 allowed hosts。
- `vite.three-match.config.js`：声明三消产物保留在 `dist/three-match/`，不覆盖发布根。
- `DEPLOYMENT_RECORD.md`：读取并更新历史活动部署记录。

检索范围包括仓库根目录、`.github/workflows/`、文件名匹配 `README*`、`DEPLOY*`、`deploy*`、`Dockerfile*`、`docker-compose*`、`netlify.toml`、`vercel.json` 的路径。未找到项目部署说明中声明的流水线地址或目标机器，部署目标留空；触发方式仅能确定为外部或人工从工作分支执行构建并托管 `dist/`。

## 质量与健康检查

- `npm run lint`：通过。
- `npm run typecheck`：通过。
- `npm run build`：通过，Vite 6.0.5 生成纯静态资源。
- `npm test`：通过，6 个测试文件、65 项测试。
- `npm run test:e2e`：通过，51 项黑盒测试。
- `npm run test:browser`：通过，1 项真实 Chromium 根入口用户路径验收，覆盖昵称输入、真实计分、真实碰撞、筛选、空态、清空和重开。
- HTTP 黑盒健康检查：`/`、`/legacy-snake/`、`/three-match/` 及各自引用资源全部返回 HTTP 200；根路径包含贪吃蛇工作流与结算排名 DOM。
- tested artifact digest：上游测试报告与 release candidate 均指向 Git 提交 `66543dacf485a0b70595cd60f886f6d4033e8f40`，本阶段从该提交构建并验证。

## 部署文件

| 文件 | byte_size | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 5619 | `9a93654892c91ffb1f6389bd3afbb04fed2969b65fe1a599ed287edc2a380467` |
| `dist/assets/main-BoiVGd3T.js` | 13408 | `9cc47a6dd7c7bdad056d8a8b488027bb012707eb1ca3b098170d65c3d3291982` |
| `dist/assets/main-Dc7l6un2.css` | 6079 | `e89ae6007adc7d82b47d3393c5e9a87daeb019994819fa1c33af909bf194b824` |
| `dist/legacy-snake/index.html` | 5824 | `105957ea224be4d72ed941e351cfce51ec4e03062b8cc6338867a34b7ca60af3` |
| `dist/three-match/index.html` | 2708 | `eec5d520180c94885f8b72ed49d5c33e09a7d60a2d24224c81fb1a9bcc90f075` |
| `dist/assets/threeMatch-0KnEVs3N.js` | 493064 | `28d10cfd0d3c8db0c8d963e2f06cb97004b90c83f24e3376f8c0e64009889a69` |
| `dist/assets/threeMatch-Cd_T---K.css` | 4152 | `e8ed662f91d3dcaaae5ff008968e5cfdbb52f6d698a0ccf6892e1a30822d9ade` |

## 回滚句柄

本阶段变更基于已测试候选 `66543dacf485a0b70595cd60f886f6d4033e8f40`。回滚时对本阶段 release candidate 提交执行 `git revert <本阶段 release_candidate git_commit_sha>`，随后重新执行 `npm run build` 并由外部部署流程托管新生成的 `dist/`。如需直接恢复上游候选源码，可从提交 `66543dacf485a0b70595cd60f886f6d4033e8f40` 重新构建。
