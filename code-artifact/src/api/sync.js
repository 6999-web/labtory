/**
 * 将 API 数据同步到 legacy 全局变量（virtual:legacy-bundle 暴露的数组）。
 */

function replaceArray(target, items) {
  if (!target || !Array.isArray(items) || items.length === 0) return false;
  target.splice(0, target.length, ...items);
  return true;
}

const STATIC_COMP_ENRICH = [
  { id: 'comp1', name: '全国大学生智能技术创新大赛2025', prize: '一等奖', level: '国家级', project: '多模态感知系统', leader: '王教授', issuer: '中国人工智能学会', desc: '在2025全国大学生智能技术创新大赛中斩获桂冠，展示了多空间智能协同感知算法的优越性能。' },
  { id: 'comp2', name: '中国大学生计算机设计大赛2025', prize: '二等奖', level: '国家级', project: '智能环境监控平台', leader: '李副教授', issuer: '全国大学生计算机设计大赛组委会', desc: '参赛作品通过高性能物联网与边缘网关，实现了实验室气态危险源的微秒级捕捉与定位。' },
  { id: 'comp3', name: '"挑战杯"大学生课外学术科技作品竞赛', prize: '三等奖', level: '国家级', project: '机器人避障寻优系统', leader: '王博士', issuer: '共青团中央、中国科协', desc: '通过融合三维激光雷达点云与深层强化学习策略，攻克了协作机械臂在科学研究环境中的安全避障难题。' },
  { id: 'comp4', name: '全国大学生软件创新大赛', prize: '一等奖', level: '省级', project: '跨域知识图谱生成平台', leader: '陈教授', issuer: '全国大学生软件创新大赛组委会', desc: '软件设计集成了大语言模型与知识图谱自动提取算法，在云端部署及并发测试中获得评委高度评价。' },
  { id: 'comp5', name: '广西大学生人工智能挑战赛', prize: '二等奖', level: '省级', project: '3D打印分布式协同框架', leader: '梁副教授', issuer: '广西人工智能学会', desc: '构建了基于边缘智能的高灵敏3D打印控制总线，大幅度降低了远程打印流失控率。' },
  { id: 'comp6', name: '广西"互联网+"大学生创新创业大赛', prize: '银奖', level: '省级', project: '智芯学术共享生态链', leader: '秦教授', issuer: '广西教育厅等部门', desc: '通过区块链智能合约与分布式账本技术，实现了学术成果存证的可追溯与不可篡改确权，推动学术转化。' },
];

function mergeCompetitions(apiList) {
  return apiList.map((bc) => {
    const staticComp = STATIC_COMP_ENRICH.find(
      (sc) => sc.name === bc.name || sc.id === bc.id || sc.id === bc.id?.replace('c', 'comp'),
    );
    return {
      id: bc.id,
      name: bc.name,
      prize: bc.prize,
      level: bc.level,
      date: bc.date,
      status: bc.status,
      project: bc.project || staticComp?.project || '多模态感知系统',
      leader: bc.leader || staticComp?.leader || '王教授',
      issuer: bc.issuer || staticComp?.issuer || '未载入颁奖单位',
      desc: bc.desc || staticComp?.desc || '暂无详细描述',
    };
  });
}

/**
 * @param {ReturnType<import('./store.js').createStore>} store
 * @param {object} g - legacy globals
 * @param {object} data - screen-data payload
 */
export function applyScreenDataToGlobals(store, g, data) {
  if (!data) return false;

  let applied = false;

  if (data.papersDatabase) {
    applied = replaceArray(g.papersDatabase, data.papersDatabase) || applied;
  }
  if (data.ipDatabase) {
    applied = replaceArray(g.ipDatabase, data.ipDatabase) || applied;
  }
  if (data.compDatabase) {
    const merged = mergeCompetitions(data.compDatabase);
    applied = replaceArray(g.compDatabase, merged) || applied;
  }
  if (data.projectsDatabase) {
    applied = replaceArray(g.projectsDatabase, data.projectsDatabase) || applied;
  }

  if (applied && g.papersDatabase?.length) {
    g.activePaper = g.papersDatabase[0];
    g.activeIP = g.ipDatabase[0];
    g.activeProject = g.projectsDatabase[0];
    g.activeComp = g.compDatabase[0];
  }

  store.screen = data;
  return applied;
}

/**
 * @param {object} twinPayload - { devices: Record<string, object> }
 * @param {object} deviceTwinState
 */
export function applyDevicesTwin(deviceTwinState, twinPayload) {
  if (!deviceTwinState || !twinPayload?.devices) return false;

  for (const [key, patch] of Object.entries(twinPayload.devices)) {
    if (!deviceTwinState[key]) continue;
    Object.assign(deviceTwinState[key], patch);
  }
  return true;
}

/**
 * @param {Array} list
 * @param {object} activitiesDatabaseRef - must be mutable array
 */
export function applyActivitiesList(activitiesDatabaseRef, list) {
  return replaceArray(activitiesDatabaseRef, list);
}
