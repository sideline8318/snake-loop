# Release Candidate：验收登记

- Activity ID：`56a26bec-fdd3-472e-8ad4-8dfaa4f0a43b`
- 输入清单 SHA-256：`04c56a77967486731cadebd3fe26d2aff6f000ca1238fba5bfec52db7f345dac`
- 父 release candidate SHA-256：`5a278dbe277c06ea58258f7b2fc877a907b1d945e642104ed260d3e8204bc4ac`
- 被验收源码提交：`ca83807f4cc119754b7b776ac0c6db370b1ac682`
- 验收记录提交：由本阶段 artifact manifest 登记推送后的远程 HEAD。
- 使用 skill：无。当前实际可用 skill 仅 `customize-opencode`，与验收职责无关。
- 构建输出：`dist/`
- 交付类型：Vite 纯静态资源
- 容器化豁免：纯静态资源，无常驻运行时、服务端、数据库或数据卷。
- 候选状态：代码候选保持不变；本阶段仅增加验收阻断记录。
- 发布入口：`https://web-6fa21a8c.apps.side419.cn/legacy-snake/`，active revision 与候选提交精确匹配。
- 验收状态：未通过，真实 Chromium 渲染三消且复核时 HTTPS 返回 404，目标结算流程不可用。
- 回滚基线：`ca83807f4cc119754b7b776ac0c6db370b1ac682`
