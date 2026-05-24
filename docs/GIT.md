# Git 仓库说明

本仓库为 **实验室数智中枢平台（Lab）** monorepo。分支策略见 **[分支与发行说明.md](./分支与发行说明.md)**。**项目文档索引**见 **[README.md](./README.md)**（本目录仅放总文档；前端/后端文档在各自子项目 `docs/`）。

## 目录

| 路径 | 说明 |
|------|------|
| `code-artifact/` | Vite 大屏前端（主前端） |
| `labhub-mvp/` | FastAPI 后端（默认 mock 数据） |
| `code_artifact.html` | 旧入口跳转页 |
| `UI图/` | 设计参考图（可选） |
| `docs/` | 项目文档、分支说明、本文件 |

## 分支规划（摘要）

| 类型 | 命名 | 用途 |
|------|------|------|
| 线上稳定 | `master` | 生产一致，仅 release / hotfix 合入 |
| 日常开发 | `develop` | 集成分支，feature 合并目标 |
| 功能 | `feature/*` | 功能模块、数据存储等 |
| 发行 | `release/*` | 发版冻结与 RC |
| 热修 | `hotfix/*` | 从 master 拉出，修完回 master + develop |
| 版本 | **Tag** `vX.Y.Z` | 发行里程碑（非分支） |

详细流程、检查清单与 Tag 命令见 [分支与发行说明.md](./分支与发行说明.md)。

## 首次克隆后

```bash
# 后端
cd labhub-mvp/backend
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
copy ..\.env.example ..\.env   # 可选

# 前端
cd ../../code-artifact
npm install
```

联调：后端 `uvicorn main:app --reload --port 8000`，前端 `npm run dev` → http://localhost:5173

## 提交范围

**建议纳入版本库：**

- 源码：`code-artifact/src/`、`labhub-mvp/backend/`
- 配置：`package.json`、`vite.config.js`、`requirements.txt`、`.env.example`
- 文档：`docs/`（项目总）、`code-artifact/docs/`（前端）、`labhub-mvp/docs/`（后端）

**不要提交（根 `.gitignore`）：**

- `node_modules/`、`code-artifact/dist/`
- `.venv/`、`__pycache__/`
- `.env`（含密钥）
- `labhub-mvp/backend/labhub.db`

## 关联远程仓库

```bash
cd /path/to/Lab
git remote add origin git@github.com:<用户名>/<仓库名>.git
git push -u origin master   # 若本地仍为 main：git branch -m main master
git push -u origin develop  # 首次需先创建 develop 并推送
```

## 提交信息示例

```
feat(frontend): 接入总览页 overview API
feat(backend): 竞赛表扩展字段持久化
fix(backend): screen-data 与前端 id 对齐
docs: 更新分支与发行说明
chore(release): v0.3.0
```

## 数据模式

后端默认 `LABHUB_DATA_SOURCE=mock`（见 `labhub-mvp/.env.example`）。SQLite 四库使用 `db` 模式时，勿提交个人 `labhub.db`。
