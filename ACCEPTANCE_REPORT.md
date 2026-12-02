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

本次验收通过。正式授权入口 `https://web-6fa21a8c.apps.side419.cn/` 的 publication revision 8 已 active，并精确绑定 Git 提交 `3a0e7430ae75745fef3c7732f0c9d968b279f316` 与上游 release candidate `edb6c5a203115398b2cbcb21e9cfc6cf37cd495fd43f2cf2d2340c0419b2d37f`。

真实 headed Chromium 在 1920×1080、2560×1440、2560×1600、3840×2160 四档桌面完成真实昵称输入、10:0 计分、ArrowUp/ArrowLeft 方向输入、碰撞结算、混合大小写与首尾空白筛选、第二名原名次保持、无匹配空态、清空恢复和重开。唯一必选验收标准 `218b3a02-dcae-4dbd-932e-4ed6f63f1270` 判定通过。

## 验收标准核对

验收标准：结算排名加载后，输入昵称片段只显示匹配玩家的昵称、得分和名次；清空查询恢复完整排名，无匹配时显示明确空态，且不改变原始名次。

四档正式入口证据的完整排名均为 Alice 第 1 名 10 分、Malik 第 2 名 0 分。第一组 JSON 验证匹配第一名，第二组 JSON 验证输入 `ALiK` 后仅显示 Malik 第 2 名 0 分；清空后四档均恢复两条完整排名。每档断言还覆盖首尾空白、无匹配空态与重开，`failures` 和 `errors` 均为空。

四张截图经目视复核，均显示混合大小写查询 `ALiK`、唯一结果 Malik、第 2 名和 0 分。页面标题、结算弹窗、比分 10:0 与再玩一次入口完整可见，`documentWidth` 与 `viewportWidth` 在四档均相等。

## 发布环境绑定

- `publication_entry_uri`：`https://web-6fa21a8c.apps.side419.cn/`。
- publication ID：`2684ed72-f2ae-479b-983d-8686f5f34a55`。
- active revision：revision 8，状态 `active`，激活时间 `2026-12-03T04:35:16.789358+08:00`。
- 候选绑定：`git_commit_sha=3a0e7430ae75745fef3c7732f0c9d968b279f316`，`artifact_sha256=edb6c5a203115398b2cbcb21e9cfc6cf37cd495fd43f2cf2d2340c0419b2d37f`。
- latest build：状态 `active`，source repo 为主仓，source commit 与 source artifact 均精确匹配本次上游候选。
- 在线资源：四档浏览器均加载 `assets/main-CqvkpOeJ.js`，HTTP 200，SHA-256 为 `9cc47a6dd7c7bdad056d8a8b488027bb012707eb1ca3b098170d65c3d3291982`，与部署基线静态资源一致。
- 历史观察：匿名 curl 曾返回 404；该结果来自访问码/Cookie 门禁，仅记录访问控制行为，不参与 revision 8 发布状态判定。
- 容器化豁免：交付物为 `dist/` 纯静态资源，无常驻应用运行时、服务端、数据库或数据卷。

## 证据完整性

- 脱敏证据包 SHA-256：`d4992a166977df64edf05f94dfea2fe927f8c45383c4918bef6f0bb2b6392206`。
- Owner API 脱敏记录 SHA-256：`0b262d30725e762162ee8dc50ce1cdb509175b7aef39ffa7f8d765c19944defd`。
- 第一名筛选四档 JSON SHA-256：`be74394cda5d500066c76ea29d9919fe09e3eda666bf5ae03f992baef497332f`。
- 第二名筛选四档 JSON SHA-256：`81982850a526aca439bfde4199459fe4c2b5095bbf12b747f4c7a9a6bd33e01d`。
- 四张截图 SHA-256：`36d81fdf2ef82f3cb66a685e00655ce8769098a3af2a223b821e7f87003d9e56`、`54f985809d6442c6cd79910998a9ca72590a7167e92b20e02b8b0e909f136ee9`、`2686afc2d35e18a353bd42d1db9a04c8bdb93aa8c18c26b2adcac00264ab837d`、`4cc3d58dcffe224c004e6dc9eb18037e5c7ff0e7f6326c3cacaa3648fb22ed63`。
- 清单中 7 个成员文件的实际 SHA-256 全部匹配声明值；附件内容不含 Cookie、访问码或 Token。

## 本次检查结果

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| release_environment_bound | 通过 | Owner API 确认 revision 8 active，提交、上游候选与在线 JS 摘要三方一致 |
| acceptance_criteria_passed | 通过 | 四档真实 headed Chromium 完整操作链通过，错误与失败数组均为空 |
| git_commit_pushed | 待本报告提交后确认 | 本报告与阶段 release candidate 将产生并推送新提交 |
| 1920×1080 | 通过 | 第二名筛选保留“第 2 名 Malik 0 分”，清空恢复完整排名 |
| 2560×1440 | 通过 | 第二名筛选保留“第 2 名 Malik 0 分”，清空恢复完整排名 |
| 2560×1600 | 通过 | 第二名筛选保留“第 2 名 Malik 0 分”，清空恢复完整排名 |
| 3840×2160 | 通过 | 第二名筛选保留“第 2 名 Malik 0 分”，清空恢复完整排名 |
