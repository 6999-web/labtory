// ================= PROJECTS DYNAMIC FUNCTIONS =================
const baseLogTemplates = [
  { text: "提交了多模态定位算法模型更新", author: "秦振凯", action: "git commit" },
  { text: "调准了三维避障测试用例，避障延时降至12ms", author: "刘东", action: "tests" },
  { text: "边缘节点LoRaWAN局域网通信压力测试通过", author: "赵明超", action: "deploy" },
  { text: "在 Neo4j 中关联了最新 3 篇文献的引用关系", author: "陈建华", action: "graph" },
  { text: "修改了 3D 打印机喷嘴温度遥测数据接口", author: "李浩", action: "git commit" },
  { text: "大屏 UI 前端图表组件样式优化完成", author: "张晴", action: "ui" }
];
let projectLogs = [];
function generateInitialLogs() {
  projectLogs = [];
  const now = new Date();
  projectsDatabase.forEach(p => {
    for (let i = 0; i < 4; i++) {
      const t = baseLogTemplates[Math.floor(Math.random() * baseLogTemplates.length)];
      const logDate = new Date(now.getTime() - i * 3600 * 1000 * 3);
      projectLogs.push({
        id: 'log-' + Math.random(),
        projectId: p.id,
        text: t.text,
        author: t.author,
        action: t.action,
        time: `${logDate.getHours().toString().padStart(2,'0')}:${logDate.getMinutes().toString().padStart(2,'0')}`
      });
    }
  });
}

function initDynProjects() {
  if (!activeProject) activeProject = projectsDatabase[0];
  renderDynProjectsSidebar();
  selectDynProject(activeProject.id);
}

function renderDynProjectsSidebar() {
  const container = document.getElementById('projects-dyn-list');
  if (!container) return;
  container.innerHTML = projectsDatabase.map(p => {
    const isActive = p.id === activeProject.id;
    let badgeColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25';
    if (p.status === '已结题') badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25';
    return `
      <div onclick="selectDynProject('${p.id}')" class="p-2.5 rounded border transition-all cursor-pointer flex flex-col gap-1.5 ${isActive ? 'bg-cyan-500/15 border-cyan-400/60 shadow-[0_0_10px_rgba(0,240,255,0.15)]' : 'bg-slate-950/20 border-cyan-500/5 hover:border-cyan-500/20'}">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-bold text-slate-200 truncate flex-1">${p.name}</span>
          <span class="text-[8px] px-1 rounded border flex-shrink-0 ${badgeColor}">${p.status}</span>
        </div>
        <div class="flex justify-between items-center text-[9px] text-slate-400">
          <span>负责人: ${p.leader.split(' ')[0]}</span>
          <span class="font-cyber">${p.budget}</span>
        </div>
      </div>
    `;
  }).join('');
}

function selectDynProject(id) {
  const p = projectsDatabase.find(item => item.id === id);
  if (!p) return;
  activeProject = p;
  
  document.getElementById('proj-dyn-active-name').textContent = p.name;
  document.getElementById('proj-dyn-active-leader').textContent = p.leader;
  document.getElementById('proj-dyn-active-date').textContent = p.date;
  
  const badge = document.getElementById('proj-dyn-active-status');
  badge.textContent = p.status;
  if (p.status === '已结题') {
    badge.className = "px-2 py-0.5 rounded text-[10px] font-bold border text-emerald-400 bg-emerald-500/10 border-emerald-500/25";
  } else {
    badge.className = "px-2 py-0.5 rounded text-[10px] font-bold border text-cyan-400 bg-cyan-500/10 border-cyan-500/25";
  }
  
  document.getElementById('proj-dyn-active-progress').textContent = `进度: ${p.progress}%`;
  
  renderDynProjectsSidebar();
  renderKanban(p.id);
  renderDynLogs(p.id);
  renderDynTeam(p.id);
  drawDynBudgetChart(p.id);

  if (window.LabAPI?.loadProjectDetail) {
    void window.LabAPI.loadProjectDetail(p.id);
  }
}

function renderKanban(projId) {
  const todoList = document.getElementById('kanban-todo-list');
  const progressList = document.getElementById('kanban-progress-list');
  const testList = document.getElementById('kanban-test-list');
  const doneList = document.getElementById('kanban-done-list');
  
  if (!todoList) return;
  
  todoList.innerHTML = '';
  progressList.innerHTML = '';
  testList.innerHTML = '';
  doneList.innerHTML = '';
  
  const tasks = kanbanTasks[projId] || [];
  let counts = { todo: 0, progress: 0, test: 0, done: 0 };
  
  tasks.forEach(t => {
    counts[t.status]++;
    let priorityColor = 'text-slate-400 border-slate-500/30';
    if (t.priority === '高') priorityColor = 'text-red-400 border-red-500/30 bg-red-500/5';
    else if (t.priority === '中') priorityColor = 'text-amber-400 border-amber-500/30 bg-amber-500/5';
    
    const card = document.createElement('div');
    card.className = `p-2.5 rounded bg-slate-950/60 border border-cyan-500/10 hover:border-cyan-400/40 transition-all cursor-pointer flex flex-col gap-1.5`;
    card.onclick = () => moveTaskState(projId, t.id);
    card.innerHTML = `
      <div class="flex justify-between items-center">
        <span class="text-[8px] px-1 py-0.2 rounded border ${priorityColor}">${t.priority}优先</span>
        <span class="text-[8px] text-slate-500 font-cyber">#${t.id}</span>
      </div>
      <h4 class="text-[10px] font-bold text-slate-200">${t.title}</h4>
      <p class="text-[9px] text-slate-400 leading-tight">${t.desc}</p>
      <div class="text-right border-t border-cyan-950/40 pt-1.5 mt-0.5 text-[8px] text-cyan-500/60 font-cyber">点击移至下一阶段 ≫</div>
    `;
    
    if (t.status === 'todo') todoList.appendChild(card);
    else if (t.status === 'progress') progressList.appendChild(card);
    else if (t.status === 'test') testList.appendChild(card);
    else if (t.status === 'done') doneList.appendChild(card);
  });
  
  document.getElementById('kanban-todo-count').textContent = counts.todo;
  document.getElementById('kanban-progress-count').textContent = counts.progress;
  document.getElementById('kanban-test-count').textContent = counts.test;
  document.getElementById('kanban-done-count').textContent = counts.done;
}

function moveTaskState(projId, taskId) {
  const tasks = kanbanTasks[projId] || [];
  const t = tasks.find(item => item.id === taskId);
  if (!t) return;
  
  const states = ['todo', 'progress', 'test', 'done'];
  const currentIdx = states.indexOf(t.status);
  const nextIdx = (currentIdx + 1) % states.length;
  t.status = states[nextIdx];
  
  renderKanban(projId);
  
  const actionLabels = { todo: '移至待处理', progress: '开始研发', test: '交付测试', done: '开发完成' };
  const newLog = {
    id: 'log-' + Math.random(),
    projectId: projId,
    text: `任务 [${t.title}] 被${actionLabels[t.status]}`,
    author: activeProject.leader.split(' ')[0],
    action: 'task',
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  };
  projectLogs.unshift(newLog);
  renderDynLogs(projId);
  
  document.getElementById('sys-notification').textContent = `任务状态流转成功: ${t.title} -> ${actionLabels[t.status]}`;
}

function filterDynProjList() {
  const q = document.getElementById('proj-dyn-search').value.toLowerCase();
  const container = document.getElementById('projects-dyn-list');
  if (!container) return;
  container.innerHTML = projectsDatabase.filter(p => p.name.toLowerCase().includes(q) || p.leader.toLowerCase().includes(q)).map(p => {
    const isActive = p.id === activeProject.id;
    let badgeColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25';
    if (p.status === '已结题') badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25';
    return `
      <div onclick="selectDynProject('${p.id}')" class="p-2.5 rounded border transition-all cursor-pointer flex flex-col gap-1.5 ${isActive ? 'bg-cyan-500/15 border-cyan-400/60 shadow-[0_0_10px_rgba(0,240,255,0.15)]' : 'bg-slate-950/20 border-cyan-500/5 hover:border-cyan-500/20'}">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-bold text-slate-200 truncate flex-1">${p.name}</span>
          <span class="text-[8px] px-1 rounded border flex-shrink-0 ${badgeColor}">${p.status}</span>
        </div>
        <div class="flex justify-between items-center text-[9px] text-slate-400">
          <span>负责人: ${p.leader.split(' ')[0]}</span>
          <span class="font-cyber">${p.budget}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderDynLogs(projId) {
  const container = document.getElementById('project-dyn-logs');
  if (!container) return;
  const logs = projectLogs.filter(l => l.projectId === projId);
  if (logs.length === 0) {
    container.innerHTML = '<p class="text-slate-500 text-center py-4">暂无研发日志</p>';
    return;
  }
  container.innerHTML = logs.map(l => {
    let actionIcon = '<i class="fa-solid fa-code text-cyan-400"></i>';
    if (l.action === 'tests') actionIcon = '<i class="fa-solid fa-square-check text-amber-400"></i>';
    else if (l.action === 'deploy') actionIcon = '<i class="fa-solid fa-cloud-arrow-up text-emerald-400"></i>';
    else if (l.action === 'task') actionIcon = '<i class="fa-solid fa-arrows-spin text-purple-400 animate-spin" style="animation-duration:5s"></i>';
    
    return `
      <div class="flex items-start gap-2 bg-slate-950/30 p-2 rounded border border-cyan-500/5 hover:border-cyan-500/10">
        <div class="mt-0.5">${actionIcon}</div>
        <div class="flex-1">
          <span class="font-bold text-slate-300 mr-1">${l.author}</span>
          <span class="text-slate-400">${l.text}</span>
        </div>
        <span class="text-[8px] text-slate-500 font-cyber">${l.time}</span>
      </div>
    `;
  }).join('');
}

function addMockLog() {
  const projId = activeProject.id;
  const t = baseLogTemplates[Math.floor(Math.random() * baseLogTemplates.length)];
  const newLog = {
    id: 'log-' + Math.random(),
    projectId: projId,
    text: t.text,
    author: t.author,
    action: t.action,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  };
  projectLogs.unshift(newLog);
  renderDynLogs(projId);
  document.getElementById('sys-notification').textContent = `项目研发流日志更新: ${t.author} ${t.text}`;
}

function renderDynTeam(projId) {
  const container = document.getElementById('proj-dyn-team-list');
  if (!container) return;
  const members = teamMembers[projId] || [];
  container.innerHTML = members.map(m => {
    let statusDot = 'bg-slate-500';
    if (m.status === '在岗') statusDot = 'bg-emerald-500 shadow-[0_0_6px_#00ff66]';
    else if (m.status === '会议中') statusDot = 'bg-amber-500 shadow-[0_0_6px_#ff9d00]';
    
    return `
      <div class="flex items-center justify-between text-xs bg-slate-950/20 p-2 rounded border border-cyan-500/5">
        <div>
          <div class="flex items-center gap-1.5">
            <span class="font-bold text-slate-200">${m.name}</span>
            <span class="text-[9px] text-slate-400">(${m.role})</span>
          </div>
          <p class="text-[9px] text-slate-500 mt-0.5">${m.desc}</p>
        </div>
        <span class="flex items-center gap-1 text-[9px] font-medium text-slate-400">
          <span class="w-1.5 h-1.5 rounded-full ${statusDot}"></span> ${m.status}
        </span>
      </div>
    `;
  }).join('');
}

function drawDynBudgetChart(projId) {
  const canvas = document.getElementById('projDynBudgetChart');
  if (!canvas) return;
  const bCtx = canvas.getContext('2d');
  if (chartInstances['dynBudget']) {
    chartInstances['dynBudget'].destroy();
  }
  chartInstances['dynBudget'] = new Chart(bCtx, {
    type: 'doughnut',
    data: {
      labels: ['硬件设备', '算法开发', '材料耗材', '学术出版'],
      datasets: [{
        data: [45, 30, 15, 10],
        backgroundColor: ['#00f0ff', '#ff9d00', '#a855f7', '#10b981'],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: { legend: { display: false } }
    }
  });
}
