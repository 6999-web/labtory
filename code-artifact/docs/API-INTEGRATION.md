# 接口层集成说明

> **初版范围**：前端 [实现状态.md](./实现状态.md) · 项目总览 [docs/实现状态说明.md](../../docs/实现状态说明.md)

## 目录结构

```
src/api/
  endpoints.js      # 路径常量（已实现 / 预留）
  client.js         # fetch 封装
  store.js          # 页面数据仓 LabAPI.store
  sync.js           # 写入 legacy 全局数组
  page-loaders.js   # 按 Tab 拉取 + 触发渲染
  services/         # 按领域拆分的请求函数
  index.js          # LabAPI 入口
```

## 使用方式

1. 启动 LabHub：`labhub-mvp` 后端 `http://127.0.0.1:8000`
2. 启动前端：`cd code-artifact && npm run dev`
3. 打开控制台可查看 `LabAPI.store.meta` 中各页 `source`：`api` | `fallback` | `mixed`

## 后端实现状态（labhub-mvp v0.3，默认 mock）

启动：`labhub-mvp/backend` → `uvicorn main:app --reload --port 8000`

| 接口 | Service | 说明 |
|------|---------|------|
| `GET /api/health` | `global` | 启动检查 |
| `GET /api/screen-data` | `screen` | 四库聚合（竞赛含 project/leader/issuer/desc） |
| `GET /api/overview/*` | `overview` | KPI、图表 → `store` / `__chartPayload` |
| `GET /api/achievements/*` | `achievements` | 展览 KPI、底栏、区块链 feed |
| `GET /api/projects/{id}/*` | `projects-dyn` | 看板、日志、团队、经费 |
| `GET /api/activities*` | `activities` | 列表写入 `activitiesDatabase` |
| `GET /api/devices/*` | `devices` | 孪生、环境、告警 |
| `GET /api/telemetry/summary` | `global` | 顶栏遥测（写入 store） |
| `POST /api/ai/chat` | `ai` | 后端已实现；**初版不验收** — UI 仍 Gemini/本地 |

### 初版不纳入验收

| 项 | 说明 |
|----|------|
| 实体设备真接入 | 打印机/机器人/监控上报；设备 Tab 仅为 mock 展示 |
| AI 大屏适配 | 小智未调用 `/api/ai/chat` |

多数 Tab 的 DOM/图表仍使用页面内置渲染；接口数据已进入 `LabAPI.store`，可按需改为驱动 UI。

## 请求失败时

各 service 的 `tryGet` 在 4xx/网络错误时回退内置数据，`store.meta.*.source` 为 `fallback`。

## 扩展步骤

1. 在后端实现对应路径，返回文档中的 JSON 形状（见各 `docs/0x-*.md`）
2. 在 `page-loaders.js` 对应 `load*` 函数中，用 `store` 数据驱动 DOM（当前多数仅写入 `store`，UI 仍用静态/HTML）
3. 可选：图表读取 `window.__chartPayload.overview` 等

## 调试

```javascript
// 浏览器控制台
LabAPI.store
LabAPI.endpoints
await LabAPI.services.overview.fetchSummary()
```
