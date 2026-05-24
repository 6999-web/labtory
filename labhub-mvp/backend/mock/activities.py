"""活动风采 — 与 code-artifact/src/js/data-extended.js 一致。"""

ACTIVITIES = [
    {"id": "act1", "title": "智能机器人高精控制算法研讨会", "category": "学术研讨", "date": "2026-05-19", "location": "310智能实验室", "members": "秦振凯 教授, 李浩 副教授, 博士后研发团队", "project": "面向多模态协同管理的智能实验室系统研发", "desc": "本次研讨会聚焦在密集多协作场景下的机械臂动作捕捉与近场轨迹寻优避障算法。秦教授展示了最新的图神经网络边缘流控模型，成功将关节反应时延降低至12ms以内，为复杂精细实验操作提供了安全保障。", "coverText": "ROBOTICS SEMINAR", "views": 342, "likes": 68, "participants": 18},
    {"id": "act2", "title": "前沿计算机视觉技术生产融合分享会", "category": "学术交流", "date": "2026-05-20", "location": "401多功能会议室", "members": "王欣宇 博士, 阿里云AI技术专家组", "project": "多协作机器人安全感知与避障决策控制平台", "desc": "分享会围绕YOLOv8在复杂环境下的实时高密度三维点云重建和障碍物分割精度展开讨论。特邀阿里专家分享了多GPU集群下的模型加速与端侧剪枝部署方案。", "coverText": "COMPUTER VISION", "views": 284, "likes": 52, "participants": 25},
    {"id": "act3", "title": "新材料高分子工件硬度实测技术交流", "category": "学术交流", "date": "2026-05-21", "location": "310智能实验室", "members": "李浩 副教授, 赵明超 工程师", "project": "基于边缘计算的工业级3D打印协同制造系统", "desc": "新材料力学参数测试小组对昨日通过工业级3D打印机打印成型的超高分子量聚乙烯（UHMWPE）工件进行了金相硬度和剪切强度对比实测。数据已通过物联数据链自动归档安全记录。", "coverText": "NEW MATERIALS", "views": 196, "likes": 35, "participants": 12},
    {"id": "act4", "title": "智芯实验室青年学者团建与创新沙龙", "category": "团队建设", "date": "2026-05-22", "location": "913协同会议室", "members": "实验室全体硕博研究生, 青年教职工", "project": "学术大数据跨域挖掘与知识图谱生成平台", "desc": "沙龙由青年科研带头人共同发起，采用开放式闪电演讲形式。多位硕博研究生分享了从图谱自动构建到复杂多轮对话助手的跨界融合灵感，并在现场通过趣味游戏增进了团队凝聚力。", "coverText": "INNOVATION SALON", "views": 420, "likes": 89, "participants": 45},
    {"id": "act5", "title": "广西壮族自治区科技厅来访团莅临考察数字孪生平台", "category": "来访接待", "date": "2026-05-23", "location": "实验室控制大屏前", "members": "自治区科技厅高新技术处处长一行, 陈建华 教授", "project": "面向多模态协同管理的智能实验室系统研发", "desc": "考察团听取了陈教授关于“310-401-913”三空间高并发高可用协同大屏的运行报告。现场演示了AI助理小智的双全工硬件调度控制，得到考察团领导的高度评价与进一步项目指导。", "coverText": "GOVERNMENT VISIT", "views": 512, "likes": 110, "participants": 30},
    {"id": "act6", "title": "实验室环境监控无源物联节点联调攻坚", "category": "科研攻坚", "date": "2026-05-24", "location": "310/401/913全空间", "members": "赵明超 工程师, 硬件研制小组成员", "project": "高灵敏多源环境监测安全物联网平台", "desc": "今日硬件组对覆盖全空间大楼的LoRaWAN及Zigbee混合局域网网关进行了抗多路径衰落压力测试。成功点亮了包括温湿度、CO2、烟雾等在内的28个低功耗探测节点，实现了秒级事件上报。", "coverText": "IOT SYSTEM TUNE", "views": 248, "likes": 45, "participants": 14},
]

ACTIVITIES_STATS = {
    "totalEvents": 72,
    "totalParticipants": 340,
    "satisfactionPercent": 98,
    "partnerOrgs": 12,
    "byCategory": {"学术研讨": 18, "学术交流": 22, "团队建设": 12, "来访接待": 8, "科研攻坚": 12},
    "heatmap": [
        {"date": "2026-05-19", "count": 2},
        {"date": "2026-05-20", "count": 1},
        {"date": "2026-05-21", "count": 2},
        {"date": "2026-05-22", "count": 1},
        {"date": "2026-05-23", "count": 3},
        {"date": "2026-05-24", "count": 2},
    ],
}
