# 部署记录：结算排名昵称定位体验

- Activity ID：`15e138ef-f3bd-461b-a445-35bd1581243a`
- Activity Key：`deployment.work.1`
- Stage Run ID：`d8a5fbac-98ad-4425-bc2d-b5f912ddd691`
- Workflow ID：`c1c758ea-35b8-474f-843b-d4c6f72cd052`
- 输入清单 SHA-256：`9313b62296f2e4110af8b1364e354028c0689369a05da4d4f2681155a8556cb2`
- 上游 release candidate SHA-256：`20cff23dac5d4bd6d3c2538220c5cf8f8d6f1865aee0da1e1d52e9a957aa0792`
- 上游 test report SHA-256：`f6a3bc0a18d825efd9ecab1cdb4be34458f6d7122dd0bc8e04cb9acfb68c0e61`
- 被测上游 Git 提交：`66543dacf485a0b70595cd60f886f6d4033e8f40`
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与部署职责无关。

## 部署结论

本阶段产出可部署的 Vite 纯静态资源并推送工作分支，外部流程可从该分支执行 `npm run build` 后托管 `dist/`。Loop 内未触发项目流水线，也未连接目标机器。

容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时、服务端、数据库或数据卷，符合纯静态资源豁免条件。

## 部署说明定位

实际读取的部署说明和配置：

- `README.md`：声明使用 `npm run build` 生成 `dist/`，通过 `npm run preview` 在 `0.0.0.0:4173` 验证。
- `package.json`：声明 Vite 构建、测试和生产预览命令。
- `vite.config.js`：声明静态构建目录、资源目录、开发服务监听和 allowed hosts。
- `DEPLOYMENT_RECORD.md`：读取并替换了历史活动部署记录。

检索范围包括仓库根目录、`.github/workflows/`、文件名匹配 `README*`、`DEPLOY*`、`deploy*`、`Dockerfile*`、`docker-compose*`、`netlify.toml`、`vercel.json` 的路径。未找到项目部署说明中声明的流水线地址或目标机器，部署目标留空；触发方式仅能确定为外部或人工从工作分支执行构建并托管 `dist/`。

## 质量与健康检查

- `npm run lint`：通过。
- `npm run typecheck`：通过。
- `npm run build`：通过，Vite 6.0.5 生成纯静态资源。
- `npm test`：通过，6 个测试文件、65 项测试。
- `npm run test:e2e`：通过，51 项黑盒测试。
- `npm run test:browser`：通过，1 项真实 Chromium 用户路径验收。
- `curl http://127.0.0.1:4173/`：HTTP 200，页面标题为“消消乐 · 3D 三消”。
- `curl http://127.0.0.1:4173/legacy-snake/`：HTTP 200，包含“Web版多用户同屏贪吃蛇大战”工作流标记。
- tested artifact digest：上游测试报告与 release candidate 均指向 Git 提交 `66543dacf485a0b70595cd60f886f6d4033e8f40`，本阶段从该提交构建并验证。

## 部署文件

| 文件 | byte_size | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 2708 | `eec5d520180c94885f8b72ed49d5c33e09a7d60a2d24224c81fb1a9bcc90f075` |
| `dist/assets/threeMatch-0KnEVs3N.js` | 493064 | `28d10cfd0d3c8db0c8d963e2f06cb97004b90c83f24e3376f8c0e64009889a69` |
| `dist/assets/threeMatch-Cd_T---K.css` | 4152 | `e8ed662f91d3dcaaae5ff008968e5cfdbb52f6d698a0ccf6892e1a30822d9ade` |
| `dist/legacy-snake/index.html` | 5838 | `d5e8e792cab8957fe00b9a374b0fba13d513ffb063819889f04199721f0d68a3` |
| `dist/assets/legacySnake-ZiChKJvN.js` | 13408 | `9cc47a6dd7c7bdad056d8a8b488027bb012707eb1ca3b098170d65c3d3291982` |
| `dist/assets/legacySnake-Dc7l6un2.css` | 6079 | `e89ae6007adc7d82b47d3393c5e9a87daeb019994819fa1c33af909bf194b824` |

## 回滚句柄

本阶段提交的父提交为 `66543dacf485a0b70595cd60f886f6d4033e8f40`。回滚时对本阶段部署记录提交执行 `git revert <本阶段 release_candidate git_commit_sha>`，随后重新执行 `npm run build` 并由外部部署流程托管新生成的 `dist/`。
