# LabHub 后端架构（v0.3）

## 目标

为 `code-artifact` 大屏提供与 `src/api/endpoints.js` 一致的 HTTP API；当前阶段 **数据以 mock 为主**，与前端 `src/js/data.js`、`data-extended.js` 对齐。

实现范围与验收见 [实现状态.md](./实现状态.md)；项目总览见 [../../docs/实现状态说明.md](../../docs/实现状态说明.md)。

## 代码目录（`backend/`）

| 目录 / 文件 | 职责 |
|-------------|------|
| `main.py` | Uvicorn 入口 |
| `app/` | `create_app()`、CORS、生命周期、`config` |
| `routers/` | HTTP 路由（按 Tab / 领域） |
| `services/` | 四库 mock ↔ SQLite 切换 |
| `mock/` | 静态数据与 `MockRepository` |
| `models.py` / `crud.py` / `database.py` | SQLite 持久化 |
| `schemas.py` | Pydantic 响应模型 |
| `ai_chat.py` / `import_excel.py` | AI 与 Excel 导入 |

## 数据源

环境变量 `LABHUB_DATA_SOURCE`（见 `../.env.example`）：

- **`mock`**（默认）：四库与各页面接口均来自 `mock/`
- **`db`**：仅四库走 SQLite；总览 / 活动 / 设备等仍为 mock

## 已实现接口

| 分组 | 路径 | 初版验收 |
|------|------|----------|
| 系统 | `GET /api/health`, `GET /api/telemetry/summary` | 是 |
| 四库 | `GET /api/screen-data`, `/api/papers`, `/api/ip`, `/api/competitions`, `/api/projects` | 是 |
| 总览 | `GET /api/overview/summary`, `/api/overview/charts` | 是 |
| 成果 | `GET /api/achievements/summary`, `/api/footer-context`, `/api/blockchain/feed` | 是 |
| 项目动态 | `GET /api/projects/{id}/kanban\|logs\|team\|budget` | 是（只读） |
| 活动 | `GET /api/activities`, `/stats`, `/upcoming`, `/{id}`, `POST /{id}/like` | 是 |
| 设备展示 | `GET /api/devices/twin`, `/api/spaces/{id}/environment`, `/api/devices/alerts` | 是（mock） |
| 导入 | `POST /api/import/excel` | 是 |
| AI | `POST /api/ai/chat` | 接口有；大屏未适配 |

`GET /api/activities` 支持 `?limit=`，总览近期动态与之共用。

## 明确未实现（初版）

| 项 | 说明 |
|----|------|
| 实体设备接入 | 无 MQTT/WebSocket；`PATCH /devices/{id}/status` 不落库 |
| 会议室 API | 无预约/会议列表 |
| 成员 / 权限 | 无用户表、无 `is_public` |
| 后台 CMS | 无通用 CRUD（除 Excel 导入四库） |

## 后续扩展

1. `feature/admin-api` — 后台与写接口  
2. `feature/rooms-api` — 会议室  
3. `feature/competition-schema` — 四库 db/mock 统一  
4. （搁置）`feature/device-hardware`  
5. （搁置）`feature/ai-screen-chat`  
