"""Initial data aligned with code_artifact.html mock databases."""

SEED_PAPERS = [
    {
        "id": "p1",
        "title": "Multimodal Perception and Optimization for Intelligent Collaborative Management in Smart Laboratories",
        "author": "秦振凯 等",
        "type": "SCI 一区",
        "date": "2026-05",
        "authors": "Zhenkai Qin, Hao Li, Xinyu Wang, Mingchao Zhao, and Jianhua Chen",
        "abstract": "Smart laboratories require multimodal sensors, real-time analytics, and efficient resource scheduling to avoid collisions and reduce energy wastage. We propose a cyber-physical architecture using graph neural networks to optimize spatial utilization.",
    },
    {
        "id": "p2",
        "title": "基于数字孪生的实验室设备状态感知与预测维护方法",
        "author": "李浩 等",
        "type": "SCI 二区",
        "date": "2026-04",
        "authors": "Hao Li, Zhenkai Qin, et al.",
        "abstract": "提出一种面向工业4.0高校科研试验大楼核心设施的数字孪生故障早期干预与主动预警模型。该方案大大降低了大型科研仪器的非计划停机风险。",
    },
    {
        "id": "p3",
        "title": "面向教学实验的智能资源调度与优化方法研究",
        "author": "王欣宇 等",
        "type": "EI 核心",
        "date": "2026-03",
        "authors": "Xinyu Wang, Jianhua Chen, et al.",
        "abstract": "针对高校教务排课与实操演练场景，通过深度强化学习对试验台位资源进行了秒级分配，使得场地整体利用率显著提高。",
    },
    {
        "id": "p4",
        "title": "多模态数据融合的实验室安全风险识别方法",
        "author": "赵明超 等",
        "type": "中文核心",
        "date": "2026-02",
        "authors": "Mingchao Zhao, Hao Li, et al.",
        "abstract": "基于多通道神经网络，实现温湿度、红外人体成像、气体浓度等指标的特征级关联。能自动对漏电、气体泄漏等初级隐患作出快速等级研判。",
    },
    {
        "id": "p5",
        "title": "实验室环境质量多源感知与舒适度评估方法",
        "author": "陈建华 等",
        "type": "EI 核心",
        "date": "2026-01",
        "authors": "Jianhua Chen, Zhenkai Qin, et al.",
        "abstract": "使用高密度温湿度计、气压计在试验大厅内组成多源无线传感器感知网，基于熵权温湿指数模型自适应调控暖通空调系统送风量。",
    },
]

SEED_INTELLECTUAL_PROPERTY = [
    {"id": "ip1", "name": "智芯方舟教育服务运营平台 V1.0", "type": "软件著作权", "code": "2026SR0135689", "date": "2026-05", "author": "智芯实验室团队"},
    {"id": "ip2", "name": "多模态体协同调度平台", "type": "软件著作权", "code": "2026SR0112471", "date": "2026-04", "author": "智芯实验室团队"},
    {"id": "ip3", "name": "知识融合生成系统", "type": "软件著作权", "code": "2026SR0098362", "date": "2026-03", "author": "智芯软件组"},
    {"id": "ip4", "name": "智能实验室环境感知方法及系统", "type": "发明专利", "code": "CN2026102458", "date": "2026-05", "author": "秦振凯, 李浩"},
    {"id": "ip5", "name": "实验室空间智能化管理系统", "type": "发明专利", "code": "CN2026101935", "date": "2026-04", "author": "王欣宇, 赵明超"},
]

SEED_COMPETITIONS = [
    {"name": "全国大学生智能技术创新大赛2025", "prize": "一等奖", "level": "国家级", "date": "2025-04-20", "status": "已获奖"},
    {"name": "中国大学生计算机设计大赛2025", "prize": "二等奖", "level": "国家级", "date": "2025-04-12", "status": "已归档"},
    {"name": '"挑战杯"大学生课外学术科技作品竞赛', "prize": "三等奖", "level": "国家级", "date": "2025-03-28", "status": "已公示"},
    {"name": "全国大学生软件创新大赛", "prize": "一等奖", "level": "省级", "date": "2025-05-10", "status": "已获奖"},
    {"name": "广东省大学生人工智能挑战赛", "prize": "二等奖", "level": "省级", "date": "2025-04-18", "status": "已归档"},
    {"name": '广东省"互联网+"大学生创新创业大赛', "prize": "银奖", "level": "省级", "date": "2025-05-05", "status": "已公示"},
]

SEED_PROJECTS = [
    {
        "id": "proj1",
        "name": "面向多模态协同管理的智能实验室系统研发",
        "leader": "秦振凯 教授",
        "type": "国家级课题",
        "budget": "240.0万",
        "date": "2024 - 2026",
        "status": "进行中",
        "progress": 75,
        "tech": ["GNN", "IoT Sensors", "Digital Twin", "ROS"],
        "abstract": "本项目旨在利用数字孪生、多模态智能感知和强化学习算法，突破高校大型科研实验室设备调度低效、安全隐患感知迟钝的瓶颈，实现实验室物理空间与数字中控的秒级同步与最优流控管理。",
    },
    {
        "id": "proj2",
        "name": "基于边缘计算的工业级3D打印协同制造系统",
        "leader": "李浩 副教授",
        "type": "横向课题",
        "budget": "85.0万",
        "date": "2025 - 2026",
        "status": "进行中",
        "progress": 60,
        "tech": ["Edge Computing", "ROS", "Web3", "Additive Mfg"],
        "abstract": "针对高分子新材料打印任务的远程高并发和长周期高精准控制需求，开发边缘网关协同调度算法，保障多终端3D打印机在长时段复杂环境下的成型物理硬度与表面质量。",
    },
    {
        "id": "proj3",
        "name": "多协作机器人安全感知与避障决策控制平台",
        "leader": "王欣宇 博士",
        "type": "省部级项目",
        "budget": "50.0万",
        "date": "2025 - 2027",
        "status": "进行中",
        "progress": 40,
        "tech": ["RL", "LiDAR", "ROS2", "YOLOv8"],
        "abstract": "研究并开发搭载于六轴协作机械臂的近场高密度点云避障算法，通过快速动作捕捉和时空轨迹寻优规划，实现实验室内机器人与科学研究人员高安全、低延时的零距离协作交互。",
    },
    {
        "id": "proj4",
        "name": "高灵敏多源环境监测安全物联网平台",
        "leader": "赵明超 工程师",
        "type": "企业自研课题",
        "budget": "15.0万",
        "date": "2025 - 2025",
        "status": "已结题",
        "progress": 100,
        "tech": ["Zigbee", "ESP32", "Grafana", "LoRaWAN"],
        "abstract": "基于LoRa和Zigbee混合局域网，部署覆盖温湿度、有害气体、过流负载等多维无源物联探头，构建实时环境监测网络，通过轻量化微服务中控提供毫秒级灾难报警响应。",
    },
    {
        "id": "proj5",
        "name": "学术大数据跨域挖掘与知识图谱生成平台",
        "leader": "陈建华 教授",
        "type": "省部级项目",
        "budget": "45.0万",
        "date": "2024 - 2025",
        "status": "已结题",
        "progress": 100,
        "tech": ["NLP", "Neo4j", "Transformers", "KG"],
        "abstract": "针对跨学科科研成果归档与科学价值客观评价，应用深度大语言模型和图神经网络技术，自动抽取海量成果间的引用与协同贡献关系，生成动态学术图谱。",
    },
]

DEFAULTS = {
    "paperId": "p1",
    "ipId": "ip1",
    "projectId": "proj1",
}


def _competition_seed_row(row: dict, index: int) -> dict:
    data = dict(row)
    data.setdefault("id", f"c{index + 1}")
    return data


def _project_seed_row(row: dict) -> dict:
    data = dict(row)
    tech = data.get("tech", "")
    if isinstance(tech, list):
        data["tech"] = ",".join(tech)
    return data


def _column_type(engine, table_name: str, column_name: str) -> str:
    from sqlalchemy import inspect

    columns = inspect(engine).get_columns(table_name)
    for column in columns:
        if column["name"] == column_name:
            return str(column["type"]).upper()
    return ""


def _schema_requires_rebuild(engine) -> bool:
    from sqlalchemy import inspect

    inspector = inspect(engine)
    table_names = set(inspector.get_table_names())
    required_tables = {
        "papers",
        "intellectual_property",
        "competitions",
        "projects",
    }
    if not required_tables.issubset(table_names):
        return False

    competition_id_type = _column_type(engine, "competitions", "id")
    project_tech_type = _column_type(engine, "projects", "tech")
    return "INT" in competition_id_type or "TEXT" not in project_tech_type


def _rebuild_achievement_tables(engine) -> None:
    import models

    tables = (
        models.Project.__table__,
        models.Competition.__table__,
        models.IntellectualProperty.__table__,
        models.Paper.__table__,
    )
    for table in tables:
        table.drop(bind=engine, checkfirst=True)
    for table in reversed(tables):
        table.create(bind=engine, checkfirst=True)


def seed_database() -> None:
    from sqlalchemy import delete

    import models
    from database import Base, SessionLocal, engine

    Base.metadata.create_all(bind=engine)
    if _schema_requires_rebuild(engine):
        _rebuild_achievement_tables(engine)

    paper_rows = [dict(row) for row in SEED_PAPERS]
    ip_rows = [dict(row) for row in SEED_INTELLECTUAL_PROPERTY]
    competition_rows = [
        _competition_seed_row(row, index)
        for index, row in enumerate(SEED_COMPETITIONS)
    ]
    project_rows = [_project_seed_row(row) for row in SEED_PROJECTS]

    with SessionLocal() as db:
        for model, rows in (
            (models.Paper, paper_rows),
            (models.IntellectualProperty, ip_rows),
            (models.Competition, competition_rows),
            (models.Project, project_rows),
        ):
            ids = [row["id"] for row in rows]
            db.execute(delete(model).where(model.id.in_(ids)))

        for index, row in enumerate(paper_rows):
            db.add(models.Paper(**row, sort_order=index))
        for index, row in enumerate(ip_rows):
            db.add(models.IntellectualProperty(**row, sort_order=index))
        for index, row in enumerate(competition_rows):
            db.add(models.Competition(**row, sort_order=index))
        for index, row in enumerate(project_rows):
            db.add(models.Project(**row, sort_order=index))

        db.commit()


if __name__ == "__main__":
    seed_database()
    print(
        "Seeded papers, intellectual_property, competitions, and projects "
        "into backend/labhub.db."
    )
