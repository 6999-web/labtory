# 实验室数智中枢平台 MVP

实验室数智中枢平台是一个用于演示实验室成果、项目、知识产权、竞赛和设备态势的大屏应用。后端已按 **`code-artifact`** 大屏的 `src/api/endpoints.js` 重构：**默认 mock 数据源**（与前端内置演示数据一致），可选切换 SQLite 管理四库。

**推荐联调前端**：仓库根目录 `code-artifact/`（Vite，`npm run dev` → `http://127.0.0.1:5173`，`/api` 代理到本后端 8000 端口）。

## 项目目录结构

```text
.
├── backend/
│   ├── main.py                      # Uvicorn 入口
│   ├── app/                         # 应用装配、配置
│   ├── routers/                     # 按领域拆分的路由
│   ├── services/                    # 业务服务（mock / db 切换）
│   ├── mock/                        # 与 code-artifact 对齐的静态数据
│   ├── models.py / crud.py          # SQLite 四库（LABHUB_DATA_SOURCE=db）
│   ├── schemas.py                   # Pydantic 模型
│   └── requirements.txt
├── frontend/                        # 旧版单页（可选）
├── code-artifact/                   # 新版 Vite 大屏（推荐）
├── start_backend.bat / .sh
└── README.md
```

详见 [docs/README.md](docs/README.md)（后端文档入口）。

## 环境要求

- Python 3.10 或更高版本，建议 Python 3.11+
- 可访问互联网以安装 Python 依赖
- 浏览器：Chrome、Edge、Firefox 或 Safari
- 后端默认端口：`8000`
- 前端推荐：`code-artifact` 端口 `5173`（旧版 `frontend` 为 `5500`）

## 后端启动步骤

Windows：

```bat
start_backend.bat
```

macOS/Linux：

```bash
chmod +x start_backend.sh start_frontend.sh
./start_backend.sh
```

脚本会进入 `backend/` 目录，执行依赖安装，然后启动：

```bash
uvicorn main:app --reload --port 8000
```

启动成功后访问：

- 健康检查：`http://127.0.0.1:8000/api/health`
- API 文档：`http://127.0.0.1:8000/docs`

## 前端启动步骤（code-artifact）

请另开一个终端窗口：

```bash
cd code-artifact
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5173`。控制台可查看 `LabAPI.store.meta` 各页 `source` 是否为 `api` / `mixed`。

旧版单页：`./start_frontend.sh` → `http://127.0.0.1:5500/frontend/index.html`

## 验证后端接口

后端启动后，可以用浏览器、Postman 或 curl 验证：

```bash
curl http://127.0.0.1:8000/api/health
curl http://127.0.0.1:8000/api/screen-data
curl http://127.0.0.1:8000/api/papers
curl http://127.0.0.1:8000/api/ip
curl http://127.0.0.1:8000/api/competitions
curl http://127.0.0.1:8000/api/projects
```

`/api/health` 应返回 `status: "ok"`。`/api/screen-data` 应返回以下字段：

- `papersDatabase`
- `ipDatabase`
- `compDatabase`
- `projectsDatabase`

其中 `projectsDatabase` 每条项目数据的 `tech` 字段应为数组，例如：

```json
"tech": ["GNN", "IoT Sensors", "Digital Twin", "ROS"]
```

## 验证前端加载后端成果数据

1. 先启动后端，再启动前端。
2. 打开 `http://127.0.0.1:5500`。
3. 打开浏览器开发者工具的 Network 面板，刷新页面。
4. 确认有请求：`http://127.0.0.1:8000/api/screen-data`，状态码为 `200`。
5. 在页面成果、论文、知识产权、竞赛或项目区域查看数据是否显示。
6. 也可以在 Console 面板输入：

```javascript
window.projectsDatabase
```

如果返回数组，且第一条数据包含数组形式的 `tech` 字段，说明前端已加载后端成果数据。

## Excel 导入说明

当前后端包含 Excel 导入接口：

```text
POST /api/import/excel
```

可使用 multipart 表单上传 Excel 文件，字段名为 `file`：

```bash
curl -X POST "http://127.0.0.1:8000/api/import/excel" -F "file=@成果数据.xlsx"
```

Excel 工作表名称和字段建议如下：

```text
papers: id, title, author, type, date, authors, abstract
ip: id, name, type, code, date, author
competitions: id, name, prize, level, date, status
projects: id, name, leader, type, budget, date, status, progress, tech, abstract
```

说明：

- `id` 和主要名称字段必填。
- `projects.progress` 需要是 `0` 到 `100` 的整数。
- `projects.tech` 可填写逗号分隔文本，例如 `GNN,IoT Sensors,Digital Twin,ROS`。
- 导入逻辑会按 `id` 更新已有记录，或插入新记录。

## 常见问题

### CORS 报错

请确认前端通过 `http://127.0.0.1:5500` 或 `http://localhost:5500` 打开，后端通过 `http://127.0.0.1:8000` 启动。后端已放行常见本地端口。

### 端口占用

如果 `8000` 或 `5500` 被占用，请先关闭占用端口的程序，或手动换端口启动。更换后端端口时，需要同步修改 `frontend/index.html` 中的 `API_BASE`。

### 数据库为空

项目保留了 `backend/labhub.db` 作为演示数据库。后端启动时会创建表；如果论文表为空，会从 `backend/seed_data.py` 写入测试数据。也可以通过 Excel 导入接口补充数据。

### 依赖安装失败

确认 Python 和 pip 可用：

```bash
python --version
python -m pip --version
```

如果网络受限，请切换可用的 Python 包源后重新执行后端启动脚本。

### 页面没有显示后端数据

请先确认 `http://127.0.0.1:8000/api/screen-data` 能正常返回 JSON。若接口正常，再检查浏览器 Network 面板中 `/api/screen-data` 请求是否为 `200`。如果请求失败，通常是后端未启动、端口不一致或浏览器 CORS 限制导致。

## 当前交付说明

- 当前阶段不包含登录功能，因此无需演示账号。
- `backend/labhub.db` 已保留在项目中，用于演示已有成果数据。
- 前端页面会在加载时请求 `http://127.0.0.1:8000/api/screen-data`，如果请求失败会使用页面内置的备用数据。
