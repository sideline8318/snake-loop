# 开发部署记录：结算排名昵称定位浏览器门禁整改

## 制品元数据

- Activity ID：`9f898957-d6e7-42c8-b296-7a42c5f24d5d`
- Workflow ID：`c1c758ea-35b8-474f-843b-d4c6f72cd052`
- 输入清单 SHA-256：`cfb5e052c8a7ff5cb7bae82f301770e91d0dad5bb8ab83ace7bb15919e130488`
- 上游技术设计 SHA-256：`24f9388638b3fad1660dde21024cf8b5d5780ccb064d4deadb513c8a84ca7816`
- 执行分支：`loop-20261130-1575f4`
- 执行 skill：无匹配 skill；当前实际可用 skill 仅 `customize-opencode`

## 部署路径

本项目运行产物为纯静态 `dist/`，符合容器化豁免条件。构建命令为 `npm run build`；预览命令为 `npm run preview -- --port 4173`，监听 `0.0.0.0:4173`。候选功能入口固定为 `/legacy-snake/`，页面头部包含当前 Workflow marker `c1c758ea-35b8-474f-843b-d4c6f72cd052`。

部署门禁要求：本地入口返回 HTTP 200 且正文包含当前 marker；随后对 `request_preview` 返回的原样外部 URL 执行相同 HTTP 200 与 marker 验证。服务保持运行至 `loop.complete_activity` 成功。
