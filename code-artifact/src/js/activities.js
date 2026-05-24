// ================= ACTIVITIES FUNCTIONS =================
let activeActFilter = '全部';
let activitiesSearchQuery = '';
let actComments = [
  { author: "王博士", text: "昨天的六轴协作机器人控制研讨会干货满满，避障时延数据很震撼！", time: "09:42" },
  { author: "陈教授", text: "科技厅领导在考察时特别赞许了 3D 打印物理断口应力分析部分的深度协作。", time: "18:24" },
  { author: "李研究生", text: "下周的材料硬度实测交流会我也想申请报名发言，怎么提交摘要？", time: "昨天" },
  { author: "苏同学", text: "青年创新沙龙的头脑风暴非常有意思，感觉能出不少合作火花！", time: "前天" }
];

function initActivities() {
  renderActivities();
  renderActivityComments();
  drawActivitiesCategoryChart();
  generateHeatmap();
  initActivitiesTagCloud();
}

function renderActivities() {
  const grid = document.getElementById('activities-grid');
  if (!grid) return;
  
  let filtered = activitiesDatabase;
  if (activeActFilter !== '全部') {
    filtered = filtered.filter(a => a.category === activeActFilter);
  }
  if (activitiesSearchQuery) {
    filtered = filtered.filter(a => a.title.toLowerCase().includes(activitiesSearchQuery) || a.desc.toLowerCase().includes(activitiesSearchQuery));
  }
  
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="col-span-full py-16 text-center text-slate-500 text-sm">未找到匹配的活动风采记录</div>';
    return;
  }
  
  grid.innerHTML = filtered.map(a => {
    let badgeColor = 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    if (a.category === '团队建设') badgeColor = 'text-purple-400 bg-purple-500/10 border-purple-500/20';
    else if (a.category === '来访接待') badgeColor = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    else if (a.category === '科研攻坚') badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    
    let coverGraphicsHtml = '';
    if (a.id === 'act1') {
      coverGraphicsHtml = `
        <svg class="absolute inset-0 w-full h-full stroke-cyan-500/10" viewBox="0 0 200 110">
          <g transform="translate(100, 60)">
            <circle cx="0" cy="0" r="5" fill="#00f0ff" class="pulse-glow-cyan" />
            <line x1="0" y1="0" x2="35" y2="-25" stroke="#00f0ff" stroke-width="2.5" />
            <circle cx="35" cy="-25" r="4.5" fill="#00ff66" />
            <line x1="35" y1="-25" x2="60" y2="-10" stroke="#00ff66" stroke-width="2" />
            <circle cx="60" cy="-10" r="3" fill="#ff9d00" />
            <path d="M 15,0 A 15,15 0 0,0 12,-9" fill="none" stroke="rgba(0, 240, 255, 0.4)" stroke-width="1" />
            <text x="-40" y="-35" fill="rgba(0,240,255,0.4)" font-size="8" font-family="Orbitron">JOINT: A2=45.2°</text>
          </g>
          <path d="M 0,20 L 200,20 M 0,55 L 200,55 M 0,90 L 200,90" stroke="rgba(0,240,255,0.03)" stroke-width="0.8" />
        </svg>
      `;
    } else if (a.id === 'act2') {
      coverGraphicsHtml = `
        <svg class="absolute inset-0 w-full h-full stroke-cyan-500/10" viewBox="0 0 200 110">
          <rect x="50" y="25" width="100" height="60" fill="rgba(0, 240, 255, 0.05)" stroke="#00f0ff" stroke-width="1" stroke-dasharray="2,2" />
          <rect x="50" y="13" width="55" height="12" fill="#00f0ff" />
          <text x="53" y="22" fill="#020613" font-size="8" font-weight="bold">person: 98%</text>
          <g transform="translate(100, 55)" stroke="#00ff66" stroke-width="0.8">
            <circle cx="-15" cy="-8" r="1.5" fill="#00ff66" />
            <circle cx="15" cy="-8" r="1.5" fill="#00ff66" />
            <circle cx="0" cy="5" r="1.5" fill="#00ff66" />
            <line x1="-15" y1="-8" x2="0" y2="5" />
            <line x1="15" y1="-8" x2="0" y2="5" />
          </g>
          <text x="10" y="100" fill="rgba(0, 255, 102, 0.4)" font-size="7" font-family="Orbitron">DETECTION MODE: ACTIVE</text>
        </svg>
      `;
    } else if (a.id === 'act3') {
      coverGraphicsHtml = `
        <svg class="absolute inset-0 w-full h-full stroke-cyan-500/10" viewBox="0 0 200 110">
          <path d="M 10,85 L 30,85 L 45,35 L 60,95 L 75,70 L 90,85 L 120,20 L 140,90 L 190,85" fill="none" stroke="#a855f7" stroke-width="1.5" class="flow-line" />
          <line x1="10" y1="85" x2="190" y2="85" stroke="rgba(255, 255, 255, 0.1)" stroke-width="0.8" />
          <text x="10" y="25" fill="#a855f7" font-size="8" font-family="Orbitron">TEMP: 232°C</text>
          <text x="10" y="37" fill="rgba(168, 85, 247, 0.6)" font-size="8" font-family="Orbitron">FLOW: 4.5mm/s</text>
        </svg>
      `;
    } else if (a.id === 'act4') {
      coverGraphicsHtml = `
        <svg class="absolute inset-0 w-full h-full stroke-cyan-500/10" viewBox="0 0 200 110">
          <g class="rotate-neon" style="transform-origin: 100px 55px; animation-duration: 20s">
            <circle cx="100" cy="55" r="5" fill="#00f0ff" />
            <circle cx="60" cy="30" r="3.5" fill="#00ff66" />
            <circle cx="140" cy="80" r="3.5" fill="#ff9d00" />
            <circle cx="135" cy="35" r="3.5" fill="#a855f7" />
            <circle cx="65" cy="80" r="3.5" fill="#00f0ff" />
            <line x1="100" y1="55" x2="60" y2="30" stroke="rgba(255,255,255,0.15)" stroke-width="0.8" />
            <line x1="100" y1="55" x2="140" y2="80" stroke="rgba(255,255,255,0.15)" stroke-width="0.8" />
            <line x1="100" y1="55" x2="135" y2="35" stroke="rgba(255,255,255,0.15)" stroke-width="0.8" />
            <line x1="100" y1="55" x2="65" y2="80" stroke="rgba(255,255,255,0.15)" stroke-width="0.8" />
          </g>
          <text x="10" y="100" fill="rgba(0, 240, 255, 0.4)" font-size="7" font-family="Orbitron">SHARING NET: 42 MEMBERS</text>
        </svg>
      `;
    } else if (a.id === 'act5') {
      coverGraphicsHtml = `
        <svg class="absolute inset-0 w-full h-full stroke-cyan-500/10" viewBox="0 0 200 110">
          <g transform="translate(100, 55)">
            <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(0, 240, 255, 0.2)" stroke-width="1" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="rgba(0, 240, 255, 0.1)" stroke-width="0.8" />
            <line x1="-38" y1="0" x2="38" y2="0" stroke="rgba(0, 240, 255, 0.15)" stroke-width="0.8" />
            <line x1="0" y1="-38" x2="0" y2="38" stroke="rgba(0, 240, 255, 0.15)" stroke-width="0.8" />
            <line x1="0" y1="0" x2="20" y2="-20" stroke="#00f0ff" stroke-width="1.5" class="pulse-glow-cyan" />
          </g>
          <text x="10" y="20" fill="#00f0ff" font-size="8" font-family="Orbitron">SCANNING DIGITAL TWIN...</text>
        </svg>
      `;
    } else {
      coverGraphicsHtml = `
        <svg class="absolute inset-0 w-full h-full stroke-cyan-500/10" viewBox="0 0 200 110">
          <circle cx="40" cy="30" r="3" fill="#00ff66" />
          <circle cx="160" cy="40" r="3.5" fill="#00ff66" />
          <circle cx="80" cy="80" r="3" fill="#ff9d00" />
          <circle cx="130" cy="75" r="4" fill="#00f0ff" class="pulse-glow-cyan" />
          <circle cx="130" cy="75" r="12" fill="none" stroke="rgba(0, 240, 255, 0.3)" stroke-width="0.8" class="pulse-glow-cyan" style="animation-duration:1.5s" />
          <line x1="40" y1="30" x2="130" y2="75" stroke="rgba(255,255,255,0.08)" stroke-width="0.8" stroke-dasharray="1,1" />
          <line x1="160" y1="40" x2="130" y2="75" stroke="rgba(255,255,255,0.08)" stroke-width="0.8" stroke-dasharray="1,1" />
          <line x1="80" y1="80" x2="130" y2="75" stroke="rgba(255,255,255,0.08)" stroke-width="0.8" stroke-dasharray="1,1" />
          <text x="10" y="20" fill="#00ff66" font-size="8" font-family="Orbitron">LoRa: 915 MHz</text>
          <text x="10" y="32" fill="rgba(0,255,102,0.6)" font-size="8" font-family="Orbitron">RSSI: -84dBm</text>
        </svg>
      `;
    }
    
    return `
      <div onclick="openActModal('${a.id}')" class="cyber-glow-border bg-cyberCard rounded-xl overflow-hidden flex flex-col gap-3 group cursor-pointer transition-all hover:-translate-y-1">
        <div class="h-28 bg-gradient-to-br from-cyan-950/40 to-slate-950 flex flex-col items-center justify-center border-b border-cyan-950/60 relative">
          <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[8px] font-cyber font-bold tracking-wider border ${badgeColor}">${a.category}</span>
          ${coverGraphicsHtml}
          <div class="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
        </div>
        <div class="p-3 flex flex-col justify-between flex-1 gap-2.5">
          <div>
            <h4 class="text-xs font-bold text-slate-200 line-clamp-1 group-hover:text-cyan-300 transition-colors">${a.title}</h4>
            <p class="text-[10px] text-slate-400 line-clamp-2 mt-1 leading-normal">${a.desc}</p>
          </div>
          <div class="flex justify-between items-center text-[8px] text-slate-500 font-cyber font-medium border-t border-cyan-950/40 pt-2">
            <span class="text-slate-400">${a.date}</span>
            <span class="text-cyan-500 group-hover:translate-x-1 transition-transform">详情 <i class="fa-solid fa-angle-right"></i></span>
          </div>
          <div class="flex justify-between items-center text-[9px] text-slate-400 mt-1 border-t border-cyan-950/30 pt-2">
            <div class="flex items-center gap-2">
              <span><i class="fa-solid fa-eye mr-0.5"></i> ${a.views}</span>
              <span><i class="fa-solid fa-users mr-0.5"></i> ${a.participants}人</span>
            </div>
            <button onclick="likeActivity(event, '${a.id}')" class="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-all px-1.5 py-0.5 rounded bg-cyan-950/30 border border-cyan-500/10 hover:border-cyan-400/40 relative">
              <i class="fa-solid fa-thumbs-up"></i> <span id="like-count-${a.id}">${a.likes}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterActivities(category) {
  activeActFilter = category;
  const btns = document.querySelectorAll('.act-filter-btn');
  btns.forEach(btn => {
    if (btn.id === `act-filter-${category}`) {
      btn.className = "act-filter-btn px-3 py-1 rounded text-[11px] font-bold tracking-widest border border-cyan-400/40 text-cyan-300 bg-cyan-950/40 shadow-[0_0_8px_rgba(0,240,255,0.15)]";
    } else {
      btn.className = "act-filter-btn px-3 py-1 rounded text-[11px] font-bold tracking-widest border border-transparent text-slate-400 hover:text-cyan-300";
    }
  });
  renderActivities();
}

function searchActivities() {
  activitiesSearchQuery = document.getElementById('act-search-input').value.toLowerCase().trim();
  renderActivities();
}

function openActModal(actId) {
  const a = activitiesDatabase.find(item => item.id === actId);
  if (!a) return;
  
  document.getElementById('act-modal-title').textContent = a.title;
  document.getElementById('act-modal-desc').textContent = a.desc;
  document.getElementById('act-modal-time').textContent = a.date;
  document.getElementById('act-modal-loc').textContent = a.location;
  document.getElementById('act-modal-members').textContent = a.members;
  document.getElementById('act-modal-project').textContent = a.project;
  
  const badge = document.getElementById('act-modal-badge');
  badge.textContent = a.category;
  let badgeStyle = 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
  if (a.category === '团队建设') badgeStyle = 'bg-purple-500/20 text-purple-400 border border-purple-500/30';
  else if (a.category === '来访接待') badgeStyle = 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
  else if (a.category === '科研攻坚') badgeStyle = 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
  badge.className = `absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-cyber font-bold tracking-wider ${badgeStyle}`;
  
  const modal = document.getElementById('act-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
}

function closeActModal() {
  const modal = document.getElementById('act-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
}

function renderActivityComments() {
  const container = document.getElementById('act-comment-list');
  if (!container) return;
  
  container.innerHTML = actComments.map(c => `
    <div class="bg-slate-950/30 p-2.5 rounded border border-cyan-500/5 hover:border-cyan-500/10 flex flex-col gap-1">
      <div class="flex justify-between items-center text-[9px]">
        <span class="font-bold text-cyan-400">${c.author}</span>
        <span class="text-slate-500 font-cyber">${c.time}</span>
      </div>
      <p class="text-[10px] text-slate-300 leading-normal">${c.text}</p>
    </div>
  `).join('');
}

function postActivityComment() {
  const nameInput = document.getElementById('act-comment-username');
  const textInput = document.getElementById('act-comment-text');
  
  const author = nameInput.value.trim() || "匿名学者";
  const text = textInput.value.trim();
  if (!text) return;
  
  const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  actComments.unshift({ author, text, time });
  
  renderActivityComments();
  textInput.value = '';
  
  document.getElementById('sys-notification').textContent = `留言发表成功: ${author} 发表了风采寄语。`;
}

function likeActivity(event, actId) {
  event.stopPropagation();
  const a = activitiesDatabase.find(item => item.id === actId);
  if (!a) return;
  a.likes++;
  
  const countSpan = document.getElementById(`like-count-${actId}`);
  if (countSpan) countSpan.textContent = a.likes;
  
  // Floating particle animation
  const btn = event.currentTarget;
  const particle = document.createElement('div');
  particle.className = 'absolute font-cyber font-black text-[11px] text-cyan-400 animate-float-up pointer-events-none z-50';
  particle.textContent = '+1';
  particle.style.left = `${event.offsetX}px`;
  particle.style.top = `${event.offsetY - 15}px`;
  btn.appendChild(particle);
  
  setTimeout(() => {
    particle.remove();
  }, 800);
  
  document.getElementById('sys-notification').textContent = `您为风采活动 [${a.title}] 点了赞！当前获赞：${a.likes}次。`;
}

function generateHeatmap() {
  const grid = document.getElementById('activity-heatmap-grid');
  if (!grid) return;
  grid.innerHTML = '';
  
  const activityCounts = [
    0, 0, 1, 0, 0, 2, 0,
    0, 1, 0, 3, 0, 0, 1,
    2, 0, 0, 0, 1, 2, 1,
    0, 2, 4, 1, 0, 0, 0,
    1, 0, 2, 0, 1, 0, 0
  ];
  
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  let html = weekdays.map(day => `<span class="text-[8px] text-slate-500 font-bold">${day}</span>`).join('');
  
  activityCounts.forEach((count, i) => {
    const dayNum = i + 1;
    let colorClass = 'bg-cyan-950/30 text-slate-600';
    let glowStyle = '';
    let tooltipText = `5月${dayNum}日: 无风采活动记录`;
    
    if (count === 1) {
      colorClass = 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/10';
      tooltipText = `5月${dayNum}日: 1场风采记录`;
    } else if (count === 2) {
      colorClass = 'bg-cyan-500/40 text-cyan-200 border border-cyan-500/20';
      tooltipText = `5月${dayNum}日: 2场风采记录`;
    } else if (count === 3) {
      colorClass = 'bg-cyan-500/70 text-slate-100 border border-cyan-400/30';
      tooltipText = `5月${dayNum}日: 3场风采记录`;
    } else if (count >= 4) {
      colorClass = 'bg-cyan-400 text-slate-950 border border-cyan-300 font-extrabold';
      glowStyle = 'box-shadow: 0 0 6px #00f0ff';
      tooltipText = `5月${dayNum}日: 4场风采记录 (极度活跃)`;
    }
    
    html += `
      <div class="group relative w-6 h-6 rounded-sm flex items-center justify-center text-[9px] cursor-pointer transition-all duration-200 hover:scale-110 hover:border-cyan-400 ${colorClass}" style="${glowStyle}">
        <span>${dayNum}</span>
        <span class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-32 bg-slate-950/95 border border-cyan-500/50 text-slate-200 text-[8px] rounded px-1.5 py-1 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-30 shadow-lg text-center leading-normal">
          ${tooltipText}
        </span>
      </div>
    `;
  });
  
  grid.innerHTML = html;
}

function initActivitiesTagCloud() {
  const cloud = document.getElementById('act-tag-cloud');
  if (!cloud) return;
  
  const tags = [
    { text: '数字孪生', size: 'text-[11px]', glow: 'shadow-[0_0_6px_rgba(0,240,255,0.4)] text-cyan-300', speed: '3s' },
    { text: '协作机器人', size: 'text-[10px]', glow: 'text-slate-300', speed: '4s' },
    { text: '多源感知', size: 'text-[12px]', glow: 'shadow-[0_0_6px_rgba(16,185,129,0.4)] text-emerald-300', speed: '2.5s' },
    { text: '3D打印', size: 'text-[10px]', glow: 'text-slate-300', speed: '5s' },
    { text: '边缘计算', size: 'text-[11px]', glow: 'shadow-[0_0_6px_rgba(245,158,11,0.4)] text-amber-300', speed: '3.5s' },
    { text: '知识图谱', size: 'text-[9px]', glow: 'text-slate-400', speed: '6s' },
    { text: 'YOLOv8', size: 'text-[11px]', glow: 'text-cyan-400', speed: '3.2s' },
    { text: 'LoRaWAN', size: 'text-[10px]', glow: 'text-emerald-400', speed: '4.2s' },
    { text: '强化学习', size: 'text-[10px]', glow: 'text-purple-400', speed: '4.8s' }
  ];
  
  cloud.innerHTML = tags.map(tag => `
    <span class="px-2 py-0.5 rounded border border-cyan-500/10 bg-cyan-950/20 font-cyber font-medium cursor-pointer hover:border-cyan-400 hover:text-white transition-all animate-pulse-slow ${tag.size} ${tag.glow}" style="animation-duration: ${tag.speed}">
      # ${tag.text}
    </span>
  `).join('');
}

function drawActivitiesCategoryChart() {
  const canvas = document.getElementById('activitiesCategoryChart');
  if (!canvas) return;
  const cCtx = canvas.getContext('2d');
  if (chartInstances['actCategory']) {
    chartInstances['actCategory'].destroy();
  }
  chartInstances['actCategory'] = new Chart(cCtx, {
    type: 'radar',
    data: {
      labels: ['学术研讨', '团队建设', '学术交流', '科研攻坚', '来访接待'],
      datasets: [{
        label: '活动频度',
        data: [18, 22, 14, 8, 10],
        backgroundColor: 'rgba(0, 240, 255, 0.25)',
        borderColor: '#00f0ff',
        borderWidth: 2,
        pointBackgroundColor: '#00f0ff',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#00f0ff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          grid: { color: 'rgba(0, 240, 255, 0.15)' },
          angleLines: { color: 'rgba(0, 240, 255, 0.15)' },
          pointLabels: { color: 'rgba(148, 163, 184, 0.85)', font: { size: 9, weight: 'bold' } },
          ticks: { display: false }
        }
      }
    }
  });
}
