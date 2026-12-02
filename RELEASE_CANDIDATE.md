# Release Candidate

- Activity ID：`15e138ef-f3bd-461b-a445-35bd1581243a`
- 输入清单 SHA-256：`9313b62296f2e4110af8b1364e354028c0689369a05da4d4f2681155a8556cb2`
- 父制品 SHA-256：`20cff23dac5d4bd6d3c2538220c5cf8f8d6f1865aee0da1e1d52e9a957aa0792`
- 源码基线提交：`66543dacf485a0b70595cd60f886f6d4033e8f40`
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与部署职责无关。
- 构建命令：`npm run build`
- 构建输出：`dist/`
- 交付类型：Vite 纯静态资源
- 容器化豁免：纯静态资源，无常驻运行时、服务端、数据库或数据卷。
- 健康检查：`/` 与 `/legacy-snake/` 均返回 HTTP 200。
- 回滚基线：`66543dacf485a0b70595cd60f886f6d4033e8f40`
