# 项目文档（Lab monorepo）

本目录仅存放 **跨前后端的项目总文档**。子项目专属文档请进入对应目录。

## 项目总文档（本目录 `docs/`）

| 文档 | 说明 |
|------|------|
| [项目文档.md](./项目文档.md) | 系统定位、八大模块、建设阶段（规划原文） |
| [实现状态说明.md](./实现状态说明.md) | 初版 v0.3 全栈验收总览（硬件 / AI 除外） |
| [分支与发行说明.md](./分支与发行说明.md) | `master` / `develop` / `feature` / `release` / `hotfix` / Tag |
| [GIT.md](./GIT.md) | 克隆、忽略项、提交规范、远程仓库 |

## 子项目文档

| 子项目 | 文档入口 | 内容 |
|--------|----------|------|
| **前端** `code-artifact/` | [code-artifact/docs/README.md](../code-artifact/docs/README.md) | 各 Tab 页面说明、API 集成、数据结构、前端实现状态 |
| **后端** `labhub-mvp/` | [labhub-mvp/docs/README.md](../labhub-mvp/docs/README.md) | 架构、路由、数据源、后端实现状态 |

## 其他

| 资源 | 路径 |
|------|------|
| 仓库启动说明 | [../README.md](../README.md) |
| UI 设计参考 | [../UI图/](../UI图/) |

## 推荐阅读顺序

1. [../README.md](../README.md) — 跑通前后端  
2. [实现状态说明.md](./实现状态说明.md) — 初版交付边界  
3. [项目文档.md](./项目文档.md) — 业务规划原文  
4. 改前端 → `code-artifact/docs/` · 改后端 → `labhub-mvp/docs/`  
5. 协作发版 → [分支与发行说明.md](./分支与发行说明.md)  
