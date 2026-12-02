# Release Candidate：稳定发布入口整改

- Activity ID：`0e7832f2-e4e4-49c4-87eb-405c89547dcd`
- 输入清单 SHA-256：`283dd81273065ab2f348f6f46d76f4bb9d8a9d886d9aa3bfc679978abc3d93b9`
- 父 release candidate SHA-256：`20cff23dac5d4bd6d3c2538220c5cf8f8d6f1865aee0da1e1d52e9a957aa0792`
- 上游测试提交：`66543dacf485a0b70595cd60f886f6d4033e8f40`
- 本阶段提交：由 artifact manifest 登记推送后的远程 HEAD。
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与部署职责无关。
- 构建输出：`dist/`
- 交付类型：Vite 纯静态资源
- 容器化豁免：纯静态资源，无常驻运行时、服务端、数据库或数据卷。
- 候选状态：发布根路由已整改，`/` 直接构建为具备昵称筛选能力的贪吃蛇应用；`/three-match/` 保留三消应用。
- 验证状态：lint、typecheck、build、65 项单元测试、51 项黑盒测试和 1 项真实 Chromium 根入口验收全部通过。
- 回滚基线：`66543dacf485a0b70595cd60f886f6d4033e8f40`
