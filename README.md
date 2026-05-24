# Lab — 实验室数智中枢平台

面向 **310、401、913** 多空间协同的智能实验室运行管理与展示系统。本仓库 monorepo：**大屏前端** `code-artifact` + **API 后端** `labhub-mvp`。

## 快速启动

```bash
# 终端 1 — 后端
cd labhub-mvp/backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000

# 终端 2 — 前端
cd code-artifact
npm install
npm run dev
```

- 大屏：http://localhost:5173/
- API 文档：http://127.0.0.1:8000/docs

## 文档在哪里

| 类型 | 入口 |
|------|------|
| **项目总文档** | **[docs/README.md](docs/README.md)** — 规划、Git、分支、全栈实现状态 |
| **前端文档** | [code-artifact/docs/README.md](code-artifact/docs/README.md) — Tab 页面、API 集成、数据结构 |
| **后端文档** | [labhub-mvp/docs/README.md](labhub-mvp/docs/README.md) — 架构、路由、mock/db |

## 仓库结构

```
Lab/
├── docs/                 # 项目总文档（规划、Git、发版）
├── code-artifact/        # 前端大屏 + code-artifact/docs/
├── labhub-mvp/           # 后端 API + labhub-mvp/docs/
├── UI图/
└── README.md             # 本文件：启动说明
```

## 初版范围（v0.3）

大屏 + mock API 联调 **基本达标**；**硬件真接入**、**AI 大屏适配**、**后台 CMS** 未做。详见 [docs/实现状态说明.md](docs/实现状态说明.md)。

## 环境变量

`labhub-mvp/.env.example` → 复制为 `.env`（可选）。默认 `LABHUB_DATA_SOURCE=mock`。
