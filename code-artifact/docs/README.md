# 前端文档（code-artifact）

实验室数智中枢 **数字大屏** 的页面与接口说明。代码：`../src/`（`partials/`、`js/`、`api/`）。

> 项目总文档（规划、Git、分支）：[../../docs/README.md](../../docs/README.md)

## 文档列表

| 文档 | 说明 |
|------|------|
| [实现状态.md](./实现状态.md) | 初版 v0.3 各 Tab 与 API 验收 |
| [API-INTEGRATION.md](./API-INTEGRATION.md) | `src/api/` 接口层与后端路径 |
| [数据结构说明.md](./数据结构说明.md) | 全局变量、四库字段、与 API 字段对照 |

### 按 Tab（页面模块）

| 文档 | Tab | 容器 |
|------|-----|------|
| [00-全局布局.md](./00-全局布局.md) | 顶栏 / 导航 / 底栏 | — |
| [01-全景总览.md](./01-全景总览.md) | 全景总览 | `#overview-container` |
| [02-成果管理.md](./02-成果管理.md) | 成果管理（5 子 Tab） | `#achievements-container` |
| [03-项目动态.md](./03-项目动态.md) | 项目动态 | `#projects-container` |
| [04-活动风采.md](./04-活动风采.md) | 活动风采 | `#activities-container` |
| [05-设备管控.md](./05-设备管控.md) | 设备管控 | `#devices-container` |

## 联调

- 开发：`npm run dev` → http://localhost:5173  
- `/api` 代理至 `http://127.0.0.1:8000`（`vite.config.js`）  
- 后端文档：[../../labhub-mvp/docs/README.md](../../labhub-mvp/docs/README.md)  
