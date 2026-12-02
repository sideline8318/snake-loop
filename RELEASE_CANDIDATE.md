# Release Candidate：验收证据更新

- Activity ID：`0f53c7e2-1b47-447f-9267-808a6f3055bd`
- 输入清单 SHA-256：`2e5b69b34f2f8a60fb85c4dd09a461480df6324611f93feec6e3e3db38ca6f02`
- 父 release candidate SHA-256：`edb6c5a203115398b2cbcb21e9cfc6cf37cd495fd43f2cf2d2340c0419b2d37f`
- 上游候选提交：`3a0e7430ae75745fef3c7732f0c9d968b279f316`
- 本阶段提交：由 artifact manifest 登记推送后的远程 HEAD。
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与验收职责无关。
- 构建输出：`dist/`
- 交付类型：Vite 纯静态资源
- 容器化豁免：纯静态资源，无常驻运行时、服务端、数据库或数据卷。
- 源码状态：本阶段未修改应用源码，仅更新验收报告和 release candidate 元数据。
- publication_entry_uri：`https://web-6fa21a8c.apps.side419.cn/legacy-snake/`。
- 验收状态：稳定功能入口与发布根均返回 HTTP 404，唯一必选验收标准未通过。
- 回滚基线：`3a0e7430ae75745fef3c7732f0c9d968b279f316`
