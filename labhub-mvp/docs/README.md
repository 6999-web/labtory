# LabHub 后端文档

FastAPI 服务，为 `code-artifact` 大屏提供 HTTP API。代码目录：`../backend/`。

## 文档列表

| 文档 | 说明 |
|------|------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | 目录结构、数据源、路由清单 |
| [实现状态.md](./实现状态.md) | 初版 v0.3 后端模块验收（排除硬件真接入） |

## 快速启动

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

- 健康检查：http://127.0.0.1:8000/api/health  
- OpenAPI：http://127.0.0.1:8000/docs  

环境变量见 `../.env.example`（`LABHUB_DATA_SOURCE=mock` 为默认）。

## 关联文档

- 项目总文档：[../../docs/README.md](../../docs/README.md)  
- 前端文档：[../../code-artifact/docs/README.md](../../code-artifact/docs/README.md)  
