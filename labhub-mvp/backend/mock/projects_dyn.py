"""项目动态 — 看板 / 团队 / 日志 / 经费。"""

KANBAN_TASKS = {
    "proj1": [
        {"id": "t1_1", "title": "图神经网络GNN模型训练", "status": "todo", "desc": "优化多模态感知数据融合特征向量", "priority": "高"},
        {"id": "t1_2", "title": "前端中控UI大屏样式联调", "status": "progress", "desc": "完善项目动态和设备监控页面", "priority": "中"},
        {"id": "t1_3", "title": "3D数字孪生物理坐标校准", "status": "test", "desc": "对齐SVG位置与室内摄像头视场角", "priority": "中"},
        {"id": "t1_4", "title": "设备全双工RPC控制通信协议", "status": "done", "desc": "实现前端开关触发deviceTwinState逻辑", "priority": "高"},
        {"id": "t1_5", "title": "AI助手问答上下文库构建", "status": "done", "desc": "编写小智知识图谱预设问答兜底", "priority": "低"},
    ],
    "proj2": [
        {"id": "t2_1", "title": "高分子耗材挤出温度测试", "status": "todo", "desc": "验证220°C至240°C硬度曲线", "priority": "高"},
        {"id": "t2_2", "title": "Web3存证智能合约部署", "status": "todo", "desc": "成果上链证明的Gas费率分析", "priority": "低"},
        {"id": "t2_3", "title": "3D打印机GCode远程下发接口", "status": "progress", "desc": "基于边缘网关的局域网长链接稳定性", "priority": "高"},
        {"id": "t2_4", "title": "成型质量视觉监控模型训练", "status": "done", "desc": "通过摄像头识别打印拉丝或溢料缺陷", "priority": "中"},
    ],
    "proj3": [
        {"id": "t3_1", "title": "六轴机械臂关节力矩校准", "status": "todo", "desc": "减小协作拖动示教时的摩擦力补偿", "priority": "中"},
        {"id": "t3_2", "title": "LiDAR三维点云避障规划", "status": "progress", "desc": "近场1米内安全停机动作优化", "priority": "高"},
        {"id": "t3_3", "title": "YOLOv8人体识别模型剪枝", "status": "test", "desc": "将模型压缩至能够在板卡上30FPS运行", "priority": "高"},
        {"id": "t3_4", "title": "ROS2 Humble系统底座配置", "status": "done", "desc": "部署跨终端多播网络通信参数", "priority": "低"},
    ],
    "proj4": [
        {"id": "t4_1", "title": "ESP32低功耗休眠策略验证", "status": "done", "desc": "测试电池供电情况下的工作寿命", "priority": "中"},
        {"id": "t4_2", "title": "有害气体电化学探头灵敏度标定", "status": "done", "desc": "确保在50ppm浓度下能稳定触发警报", "priority": "高"},
        {"id": "t4_3", "title": "LoRaWAN局域网网关抗干扰能力", "status": "done", "desc": "在大厅重载电磁环境下丢包率分析", "priority": "高"},
    ],
    "proj5": [
        {"id": "t5_1", "title": "Neo4j图数据库模型建模", "status": "done", "desc": "确定成果-作者-机构三元组拓扑", "priority": "低"},
        {"id": "t5_2", "title": "Transformer关系抽取微调", "status": "done", "desc": "利用10万篇文献摘要标注集微调BERT", "priority": "高"},
        {"id": "t5_3", "title": "知识图谱大屏可视化渲染", "status": "done", "desc": "使用Sigma.js展现动态聚类网络", "priority": "中"},
    ],
}

TEAM_MEMBERS = {
    "proj1": [
        {"name": "秦振凯", "role": "课题负责人/教授", "status": "在岗", "desc": "主持算法设计与模型审查", "color": "text-cyan-400"},
        {"name": "李浩", "role": "主研/副教授", "status": "会议中", "desc": "协调物理沙盘物联接口", "color": "text-amber-400"},
        {"name": "刘东", "role": "博士后", "status": "在岗", "desc": "开发强化学习边缘控制器", "color": "text-cyan-400"},
        {"name": "张晴", "role": "研究生", "status": "外勤", "desc": "进行大屏UI前端图表对接", "color": "text-slate-500"},
    ],
    "proj2": [
        {"name": "李浩", "role": "课题负责人/副教授", "status": "在岗", "desc": "主持协同成型算法开发", "color": "text-cyan-400"},
        {"name": "赵明超", "role": "主研/工程师", "status": "在岗", "desc": "调试打印机固件与接口", "color": "text-cyan-400"},
        {"name": "陈兵", "role": "研究生", "status": "请假", "desc": "记录工件切片硬度实验数据", "color": "text-slate-500"},
    ],
    "proj3": [
        {"name": "王欣宇", "role": "课题负责人/博士", "status": "在岗", "desc": "主攻关节动力学控制", "color": "text-cyan-400"},
        {"name": "马越", "role": "助研", "status": "在岗", "desc": "YOLO目标识别模型调优", "color": "text-cyan-400"},
        {"name": "苏洁", "role": "研究生", "status": "在岗", "desc": "调试ROS2导航堆栈", "color": "text-cyan-400"},
    ],
    "proj4": [
        {"name": "赵明超", "role": "课题负责人/工程师", "status": "会议中", "desc": "总体物联网络设计", "color": "text-amber-400"},
        {"name": "何洋", "role": "硬件助研", "status": "外勤", "desc": "部署测温节点于机房", "color": "text-slate-500"},
    ],
    "proj5": [
        {"name": "陈建华", "role": "课题负责人/教授", "status": "在岗", "desc": "审查图谱关系确切性", "color": "text-cyan-400"},
        {"name": "周婷", "role": "博士后", "status": "会议中", "desc": "抽取算法论文三元组", "color": "text-amber-400"},
    ],
}

PROJECT_LOGS = {
    "proj1": [
        {"id": "log-p1-1", "text": "提交了多模态定位算法模型更新", "author": "秦振凯", "action": "commit", "time": "14:32"},
        {"id": "log-p1-2", "text": "调准了三维避障测试用例，避障延时降至12ms", "author": "刘东", "action": "tests", "time": "11:15"},
        {"id": "log-p1-3", "text": "大屏 UI 前端图表组件样式优化完成", "author": "张晴", "action": "ui", "time": "09:40"},
    ],
    "proj2": [
        {"id": "log-p2-1", "text": "修改了 3D 打印机喷嘴温度遥测数据接口", "author": "李浩", "action": "commit", "time": "16:08"},
        {"id": "log-p2-2", "text": "边缘节点通信压力测试通过", "author": "赵明超", "action": "deploy", "time": "13:22"},
    ],
    "proj3": [
        {"id": "log-p3-1", "text": "YOLOv8 模型剪枝至板端 30FPS", "author": "马越", "action": "tests", "time": "15:50"},
    ],
    "proj4": [
        {"id": "log-p4-1", "text": "LoRaWAN 网关抗干扰测试完成", "author": "赵明超", "action": "deploy", "time": "10:00"},
    ],
    "proj5": [
        {"id": "log-p5-1", "text": "在 Neo4j 中关联了最新 3 篇文献的引用关系", "author": "陈建华", "action": "graph", "time": "17:30"},
    ],
}

PROJECT_BUDGETS = {
    "proj1": {
        "total": "240.0万",
        "spent": "180.0万",
        "categories": [
            {"label": "硬件设备", "amount": 80, "percent": 33},
            {"label": "算法开发", "amount": 72, "percent": 30},
            {"label": "材料耗材", "amount": 36, "percent": 15},
            {"label": "学术出版", "amount": 24, "percent": 10},
        ],
    },
    "proj2": {
        "total": "85.0万",
        "spent": "51.0万",
        "categories": [
            {"label": "硬件设备", "amount": 30, "percent": 35},
            {"label": "算法开发", "amount": 25, "percent": 29},
            {"label": "材料耗材", "amount": 20, "percent": 24},
            {"label": "学术出版", "amount": 10, "percent": 12},
        ],
    },
    "proj3": {
        "total": "50.0万",
        "spent": "20.0万",
        "categories": [
            {"label": "硬件设备", "amount": 22, "percent": 44},
            {"label": "算法开发", "amount": 18, "percent": 36},
            {"label": "材料耗材", "amount": 6, "percent": 12},
            {"label": "学术出版", "amount": 4, "percent": 8},
        ],
    },
    "proj4": {
        "total": "15.0万",
        "spent": "15.0万",
        "categories": [
            {"label": "硬件设备", "amount": 9, "percent": 60},
            {"label": "算法开发", "amount": 3, "percent": 20},
            {"label": "材料耗材", "amount": 2, "percent": 13},
            {"label": "学术出版", "amount": 1, "percent": 7},
        ],
    },
    "proj5": {
        "total": "45.0万",
        "spent": "45.0万",
        "categories": [
            {"label": "硬件设备", "amount": 10, "percent": 22},
            {"label": "算法开发", "amount": 25, "percent": 56},
            {"label": "材料耗材", "amount": 5, "percent": 11},
            {"label": "学术出版", "amount": 5, "percent": 11},
        ],
    },
}

_COLUMN_DEFS = [
    ("todo", "待处理"),
    ("progress", "进行中"),
    ("test", "测试中"),
    ("done", "已完成"),
]


def build_kanban(project_id: str) -> dict:
    tasks = KANBAN_TASKS.get(project_id, [])
    columns = [{"id": col_id, "title": title, "tasks": []} for col_id, title in _COLUMN_DEFS]
    index = {col_id: idx for idx, (col_id, _) in enumerate(_COLUMN_DEFS)}
    for task in tasks:
        col_idx = index.get(task["status"], 0)
        columns[col_idx]["tasks"].append(
            {
                "id": task["id"],
                "title": task["title"],
                "priority": task["priority"],
                "desc": task["desc"],
            }
        )
    return {"projectId": project_id, "columns": columns}
