"""四库数据 — 与 code-artifact/src/js/data.js 一致。"""

PAPERS = [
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

INTELLECTUAL_PROPERTY = [
    {"id": "ip1", "name": "智芯方舟教育服务运营平台 V1.0", "type": "软件著作权", "code": "2026SR0135689", "date": "2026-05", "author": "智芯实验室团队"},
    {"id": "ip2", "name": "多模态体协同调度平台", "type": "软件著作权", "code": "2026SR0112471", "date": "2026-04", "author": "智芯实验室团队"},
    {"id": "ip3", "name": "知识融合生成系统", "type": "软件著作权", "code": "2026SR0098362", "date": "2026-03", "author": "智芯软件组"},
    {"id": "ip4", "name": "智能实验室环境感知方法及系统", "type": "发明专利", "code": "CN2026102458", "date": "2026-05", "author": "秦振凯, 李浩"},
    {"id": "ip5", "name": "实验室空间智能化管理系统", "type": "发明专利", "code": "CN2026101935", "date": "2026-04", "author": "王欣宇, 赵明超"},
]

COMPETITIONS = [
    {"id": "comp1", "name": "全国大学生智能技术创新大赛2025", "prize": "一等奖", "level": "国家级", "date": "2025-04-20", "status": "已获奖", "project": "多模态感知系统", "leader": "王教授", "issuer": "中国人工智能学会", "desc": "在2025全国大学生智能技术创新大赛中斩获桂冠，展示了多空间智能协同感知算法的优越性能。"},
    {"id": "comp2", "name": "中国大学生计算机设计大赛2025", "prize": "二等奖", "level": "国家级", "date": "2025-04-12", "status": "已归档", "project": "智能环境监控平台", "leader": "李副教授", "issuer": "全国大学生计算机设计大赛组委会", "desc": "参赛作品通过高性能物联网与边缘网关，实现了实验室气态危险源的微秒级捕捉与定位。"},
    {"id": "comp3", "name": '"挑战杯"大学生课外学术科技作品竞赛', "prize": "三等奖", "level": "国家级", "date": "2025-03-28", "status": "已公示", "project": "机器人避障寻优系统", "leader": "王博士", "issuer": "共青团中央、中国科协", "desc": "通过融合三维激光雷达点云与深层强化学习策略，攻克了协作机械臂在科学研究环境中的安全避障难题。"},
    {"id": "comp4", "name": "全国大学生软件创新大赛", "prize": "一等奖", "level": "省级", "date": "2025-05-10", "status": "已获奖", "project": "跨域知识图谱生成平台", "leader": "陈教授", "issuer": "全国大学生软件创新大赛组委会", "desc": "软件设计集成了大语言模型与知识图谱自动提取算法，在云端部署及并发测试中获得评委高度评价。"},
    {"id": "comp5", "name": "广西大学生人工智能挑战赛", "prize": "二等奖", "level": "省级", "date": "2025-04-18", "status": "已归档", "project": "3D打印分布式协同框架", "leader": "梁副教授", "issuer": "广西人工智能学会", "desc": "构建了基于边缘智能的高灵敏3D打印控制总线，大幅度降低了远程打印流失控率。"},
    {"id": "comp6", "name": '广西"互联网+"大学生创新创业大赛', "prize": "银奖", "level": "省级", "date": "2025-05-05", "status": "已公示", "project": "智芯学术共享生态链", "leader": "秦教授", "issuer": "广西教育厅等部门", "desc": "通过区块链智能合约与分布式账本技术，实现了学术成果存证的可追溯与不可篡改确权，推动学术转化。"},
]

PROJECTS = [
    {"id": "proj1", "name": "面向多模态协同管理的智能实验室系统研发", "leader": "秦振凯 教授", "type": "国家级课题", "budget": "240.0万", "date": "2024 - 2026", "status": "进行中", "progress": 75, "tech": ["GNN", "IoT Sensors", "Digital Twin", "ROS"], "abstract": "本项目旨在利用数字孪生、多模态智能感知和强化学习算法，突破高校大型科研实验室设备调度低效、安全隐患感知迟钝的瓶颈，实现实验室物理空间与数字中控的秒级同步与最优流控管理。"},
    {"id": "proj2", "name": "基于边缘计算的工业级3D打印协同制造系统", "leader": "李浩 副教授", "type": "横向课题", "budget": "85.0万", "date": "2025 - 2026", "status": "进行中", "progress": 60, "tech": ["Edge Computing", "ROS", "Web3", "Additive Mfg"], "abstract": "针对高分子新材料打印任务的远程高并发和长周期高精准控制需求，开发边缘网关协同调度算法，保障多终端3D打印机在长时段复杂环境下的成型物理硬度与表面质量。"},
    {"id": "proj3", "name": "多协作机器人安全感知与避障决策控制平台", "leader": "王欣宇 博士", "type": "省部级项目", "budget": "50.0万", "date": "2025 - 2027", "status": "进行中", "progress": 40, "tech": ["RL", "LiDAR", "ROS2", "YOLOv8"], "abstract": "研究并开发搭载于六轴协作机械臂的近场高密度点云避障算法，通过快速动作捕捉和时空轨迹寻优规划，实现实验室内机器人与科学研究人员高安全、低延时的零距离协作交互。"},
    {"id": "proj4", "name": "高灵敏多源环境监测安全物联网平台", "leader": "赵明超 工程师", "type": "企业自研课题", "budget": "15.0万", "date": "2025 - 2025", "status": "已结题", "progress": 100, "tech": ["Zigbee", "ESP32", "Grafana", "LoRaWAN"], "abstract": "基于LoRa和Zigbee混合局域网，部署覆盖温湿度、有害气体、过流负载等多维无源物联探头，构建实时环境监测网络，通过轻量化微服务中控提供毫秒级灾难报警响应。"},
    {"id": "proj5", "name": "学术大数据跨域挖掘与知识图谱生成平台", "leader": "陈建华 教授", "type": "省部级项目", "budget": "45.0万", "date": "2024 - 2025", "status": "已结题", "progress": 100, "tech": ["NLP", "Neo4j", "Transformers", "KG"], "abstract": "针对跨学科科研成果归档与科学价值客观评价，应用深度大语言模型和图神经网络技术，自动抽取海量成果间的引用与协同贡献关系，生成动态学术图谱。"},
]
