// ================= ACTIVITIES DATABASE =================
const activitiesDatabase = [
  { id: 'act1', title: '智能机器人高精控制算法研讨会', category: '学术研讨', date: '2026-05-19', location: '310智能实验室', members: '秦振凯 教授, 李浩 副教授, 博士后研发团队', project: '面向多模态协同管理的智能实验室系统研发', desc: '本次研讨会聚焦在密集多协作场景下的机械臂动作捕捉与近场轨迹寻优避障算法。秦教授展示了最新的图神经网络边缘流控模型，成功将关节反应时延降低至12ms以内，为复杂精细实验操作提供了安全保障。', coverText: 'ROBOTICS SEMINAR', views: 342, likes: 68, participants: 18 },
  { id: 'act2', title: '前沿计算机视觉技术生产融合分享会', category: '学术交流', date: '2026-05-20', location: '401多功能会议室', members: '王欣宇 博士, 阿里云AI技术专家组', project: '多协作机器人安全感知与避障决策控制平台', desc: '分享会围绕YOLOv8在复杂环境下的实时高密度三维点云重建和障碍物分割精度展开讨论。特邀阿里专家分享了多GPU集群下的模型加速与端侧剪枝部署方案。', coverText: 'COMPUTER VISION', views: 284, likes: 52, participants: 25 },
  { id: 'act3', title: '新材料高分子工件硬度实测技术交流', category: '学术交流', date: '2026-05-21', location: '310智能实验室', members: '李浩 副教授, 赵明超 工程师', project: '基于边缘计算的工业级3D打印协同制造系统', desc: '新材料力学参数测试小组对昨日通过工业级3D打印机打印成型的超高分子量聚乙烯（UHMWPE）工件进行了金相硬度和剪切强度对比实测。数据已通过物联数据链自动归档安全记录。', coverText: 'NEW MATERIALS', views: 196, likes: 35, participants: 12 },
  { id: 'act4', title: '智芯实验室青年学者团建与创新沙龙', category: '团队建设', date: '2026-05-22', location: '913协同会议室', members: '实验室全体硕博研究生, 青年教职工', project: '学术大数据跨域挖掘与知识图谱生成平台', desc: '沙龙由青年科研带头人共同发起，采用开放式闪电演讲形式。多位硕博研究生分享了从图谱自动构建到复杂多轮对话助手的跨界融合灵感，并在现场通过趣味游戏增进了团队凝聚力。', coverText: 'INNOVATION SALON', views: 420, likes: 89, participants: 45 },
  { id: 'act5', title: '广西壮族自治区科技厅来访团莅临考察数字孪生平台', category: '来访接待', date: '2026-05-23', location: '实验室控制大屏前', members: '自治区科技厅高新技术处处长一行, 陈建华 教授', project: '面向多模态协同管理的智能实验室系统研发', desc: '考察团听取了陈教授关于“310-401-913”三空间高并发高可用协同大屏的运行报告。现场演示了AI助理小智的双全工硬件调度控制，得到考察团领导的高度评价与进一步项目指导。', coverText: 'GOVERNMENT VISIT', views: 512, likes: 110, participants: 30 },
  { id: 'act6', title: '实验室环境监控无源物联节点联调攻坚', category: '科研攻坚', date: '2026-05-24', location: '310/401/913全空间', members: '赵明超 工程师, 硬件研制小组成员', project: '高灵敏多源环境监测安全物联网平台', desc: '今日硬件组对覆盖全空间大楼的LoRaWAN及Zigbee混合局域网网关进行了抗多路径衰落压力测试。成功点亮了包括温湿度、CO2、烟雾等在内的28个低功耗探测节点，实现了秒级事件上报。', coverText: 'IOT SYSTEM TUNE', views: 248, likes: 45, participants: 14 }
];

// ================= KANBAN TASKS DATABASE =================
const kanbanTasks = {
  'proj1': [
    { id: 't1_1', title: '图神经网络GNN模型训练', status: 'todo', desc: '优化多模态感知数据融合特征向量', priority: '高' },
    { id: 't1_2', title: '前端中控UI大屏样式联调', status: 'progress', desc: '完善项目动态和设备监控页面', priority: '中' },
    { id: 't1_3', title: '3D数字孪生物理坐标校准', status: 'test', desc: '对齐SVG位置与室内摄像头视场角', priority: '中' },
    { id: 't1_4', title: '设备全双工RPC控制通信协议', status: 'done', desc: '实现前端开关触发deviceTwinState逻辑', priority: '高' },
    { id: 't1_5', title: 'AI助手问答上下文库构建', status: 'done', desc: '编写小智知识图谱预设问答兜底', priority: '低' }
  ],
  'proj2': [
    { id: 't2_1', title: '高分子耗材挤出温度测试', status: 'todo', desc: '验证220°C至240°C硬度曲线', priority: '高' },
    { id: 't2_2', title: 'Web3存证智能合约部署', status: 'todo', desc: '成果上链证明的Gas费率分析', priority: '低' },
    { id: 't2_3', title: '3D打印机GCode远程下发接口', status: 'progress', desc: '基于边缘网关的局域网长链接稳定性', priority: '高' },
    { id: 't2_4', title: '成型质量视觉监控模型训练', status: 'done', desc: '通过摄像头识别打印拉丝或溢料缺陷', priority: '中' }
  ],
  'proj3': [
    { id: 't3_1', title: '六轴机械臂关节力矩校准', status: 'todo', desc: '减小协作拖动示教时的摩擦力补偿', priority: '中' },
    { id: 't3_2', title: 'LiDAR三维点云避障规划', status: 'progress', desc: '近场1米内安全停机动作优化', priority: '高' },
    { id: 't3_3', title: 'YOLOv8人体识别模型剪枝', status: 'test', desc: '将模型压缩至能够在板卡上30FPS运行', priority: '高' },
    { id: 't3_4', title: 'ROS2 Humble系统底座配置', status: 'done', desc: '部署跨终端多播网络通信参数', priority: '低' }
  ],
  'proj4': [
    { id: 't4_1', title: 'ESP32低功耗休眠策略验证', status: 'done', desc: '测试电池供电情况下的工作寿命', priority: '中' },
    { id: 't4_2', title: '有害气体电化学探头灵敏度标定', status: 'done', desc: '确保在50ppm浓度下能稳定触发警报', priority: '高' },
    { id: 't4_3', title: 'LoRaWAN局域网网关抗干扰能力', status: 'done', desc: '在大厅重载电磁环境下丢包率分析', priority: '高' }
  ],
  'proj5': [
    { id: 't5_1', title: 'Neo4j图数据库模型建模', status: 'done', desc: '确定成果-作者-机构三元组拓扑', priority: '低' },
    { id: 't5_2', title: 'Transformer关系抽取微调', status: 'done', desc: '利用10万篇文献摘要标注集微调BERT', priority: '高' },
    { id: 't5_3', title: '知识图谱大屏可视化渲染', status: 'done', desc: '使用Sigma.js展现动态聚类网络', priority: '中' }
  ]
};

// ================= TEAM ROSTER DATABASE =================
const teamMembers = {
  'proj1': [
    { name: '秦振凯', role: '课题负责人/教授', status: '在岗', desc: '主持算法设计与模型审查', color: 'text-cyan-400' },
    { name: '李浩', role: '主研/副教授', status: '会议中', desc: '协调物理沙盘物联接口', color: 'text-amber-400' },
    { name: '刘东', role: '博士后', status: '在岗', desc: '开发强化学习边缘控制器', color: 'text-cyan-400' },
    { name: '张晴', role: '研究生', status: '外勤', desc: '进行大屏UI前端图表对接', color: 'text-slate-500' }
  ],
  'proj2': [
    { name: '李浩', role: '课题负责人/副教授', status: '在岗', desc: '主持协同成型算法开发', color: 'text-cyan-400' },
    { name: '赵明超', role: '主研/工程师', status: '在岗', desc: '调试打印机固件与接口', color: 'text-cyan-400' },
    { name: '陈兵', role: '研究生', status: '请假', desc: '记录工件切片硬度实验数据', color: 'text-slate-500' }
  ],
  'proj3': [
    { name: '王欣宇', role: '课题负责人/博士', status: '在岗', desc: '主攻关节动力学控制', color: 'text-cyan-400' },
    { name: '马越', role: '助研', status: '在岗', desc: 'YOLO目标识别模型调优', color: 'text-cyan-400' },
    { name: '苏洁', role: '研究生', status: '在岗', desc: '调试ROS2导航堆栈', color: 'text-cyan-400' }
  ],
  'proj4': [
    { name: '赵明超', role: '课题负责人/工程师', status: '会议中', desc: '总体物联网络设计', color: 'text-amber-400' },
    { name: '何洋', role: '硬件助研', status: '外勤', desc: '部署测温节点于机房', color: 'text-slate-500' }
  ],
  'proj5': [
    { name: '陈建华', role: '课题负责人/教授', status: '在岗', desc: '审查图谱关系确切性', color: 'text-cyan-400' },
    { name: '周婷', role: '博士后', status: '会议中', desc: '抽取算法论文三元组', color: 'text-amber-400' }
  ]
};
