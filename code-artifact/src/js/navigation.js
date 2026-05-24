// ================= MAIN NAVIGATION ROUTER =================
async function switchTab(tabId) {
  const allContainers = ['overview-container', 'achievements-container', 'projects-container', 'activities-container', 'devices-container'];
  allContainers.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('hidden');
      if(id === 'overview-container') el.classList.remove('grid');
    }
  });
  
  const subNav = document.getElementById('achievements-subnav');
  subNav.classList.add('hidden');

  const tabs = ['overview', 'achievements', 'projects', 'activities', 'devices'];
  tabs.forEach(id => {
    const btn = document.getElementById('tab-' + id);
    if (btn) {
      btn.className = "tab-btn px-6 py-1.5 rounded border transition-all text-xs font-bold tracking-widest border-transparent text-slate-400 hover:text-cyan-300 hover:border-cyan-400/20 hover:bg-cyan-500/10";
    }
  });

  destroyAllCharts();
  
  const activeBtn = document.getElementById('tab-' + tabId);
  if (activeBtn) {
    activeBtn.className = "tab-btn px-6 py-1.5 rounded border transition-all text-xs font-bold tracking-widest border-cyan-400/60 text-cyan-300 bg-gradient-to-r from-cyan-950/80 to-blue-950/80 shadow-[0_0_12px_rgba(0,240,255,0.25)]";
  }

  // 显示对应页面容器
  if (tabId === 'overview') {
    const container = document.getElementById('overview-container');
    container.classList.remove('hidden');
    container.classList.add('grid');
  } else if (tabId === 'achievements') {
    document.getElementById('achievements-container').classList.remove('hidden');
    subNav.classList.remove('hidden');
  } else if (tabId === 'projects') {
    const container = document.getElementById('projects-container');
    container.classList.remove('hidden');
    container.classList.add('grid');
    document.getElementById('footer-left-content').innerHTML = '';
  } else if (tabId === 'activities') {
    document.getElementById('activities-container').classList.remove('hidden');
    document.getElementById('footer-left-content').innerHTML = '';
  } else if (tabId === 'devices') {
    const container = document.getElementById('devices-container');
    container.classList.remove('hidden');
    container.classList.add('grid');
    document.getElementById('footer-left-content').innerHTML = '';
  }

  // 接口层加载 + 渲染（见 src/api/page-loaders.js）
  if (window.LabAPI?.loadPage) {
    try {
      await window.LabAPI.loadPage(tabId, { subTab: 'exhibition' });
    } catch (err) {
      console.warn('switchTab loadPage failed', err);
      legacySwitchTabRender(tabId);
    }
    setTabNotification(tabId);
    return;
  }

  legacySwitchTabRender(tabId);
  setTabNotification(tabId);
}

function legacySwitchTabRender(tabId) {
  const subNav = document.getElementById('achievements-subnav');

  if (tabId === 'overview') {
    renderOverviewFooterLeft();
    drawOverviewCharts();
    renderDeviceList();
    recalculateStats();
    initInteractiveMap();
  } else if (tabId === 'achievements') {
    renderAchievementsFooterLeft();
    switchSubTab('exhibition');
  } else if (tabId === 'projects') {
    initDynProjects();
  } else if (tabId === 'activities') {
    initActivities();
  } else if (tabId === 'devices') {
    initDevicesPage();
  }
}

function setTabNotification(tabId) {
  const el = document.getElementById('sys-notification');
  if (!el) return;
  const messages = {
    overview: '空间中枢全景总览已加载。您可以通过左侧概览和中间的3D孪生蓝图实时掌控各区域运行指标。',
    achievements: '成果展示视图已加载。您可以通过二级菜单查看论文、知识产权及竞赛成果。',
    projects: '项目动态管理模块加载成功。',
    activities: '活动风采画廊加载成功。',
    devices: '空间设备控制中心已连通底层传感器。',
  };
  if (messages[tabId]) el.textContent = messages[tabId];
}

// ================= RENDER DYNAMIC BOTTOM FOOTER LEFT =================
function renderOverviewFooterLeft() {
  const parent = document.getElementById('footer-left-content');
  if (!parent) return;
  parent.innerHTML = `
    <div class="cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col gap-3 overflow-hidden">
      <div class="flex items-center justify-between border-b border-cyan-950/60 pb-2">
        <h3 class="text-xs font-bold tracking-widest text-cyan-400 flex items-center gap-2">
          <span class="w-1.5 h-3.5 bg-cyan-400 inline-block"></span>
          近期活动
        </h3>
        <div class="flex items-center gap-2">
          <button onclick="scrollActivities('left')" class="w-6 h-6 rounded bg-cyan-950/60 border border-cyan-500/30 hover:border-cyan-400 text-slate-300 text-[10px] flex items-center justify-center transition-all">
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <button onclick="scrollActivities('right')" class="w-6 h-6 rounded bg-cyan-950/60 border border-cyan-500/30 hover:border-cyan-400 text-slate-300 text-[10px] flex items-center justify-center transition-all">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
      <div class="relative w-full overflow-hidden">
        <div id="activity-carousel" class="flex gap-4 transition-transform duration-500 ease-in-out" style="transform: translateX(0px)">
          <div class="min-w-[240px] w-[240px] bg-slate-950/40 border border-cyan-500/10 rounded-lg p-3 flex flex-col gap-2 cursor-pointer">
            <div class="relative h-20 w-full rounded bg-slate-900/60 overflow-hidden flex items-center justify-center border border-cyan-950">
              <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[8px] font-cyber font-bold tracking-wider">05-19 周一</span>
              <text class="text-slate-500 font-cyber font-bold text-[10px]">ROBOTICS SEMINAR</text>
            </div>
            <div>
              <h4 class="text-xs font-bold text-slate-200">智能机器人研讨会</h4>
              <p class="text-[10px] text-slate-400 mt-1">探索机器人高精控制新算法</p>
            </div>
          </div>
          <div class="min-w-[240px] w-[240px] bg-slate-950/40 border border-cyan-500/10 rounded-lg p-3 flex flex-col gap-2 cursor-pointer">
            <div class="relative h-20 w-full rounded bg-slate-900/60 overflow-hidden flex items-center justify-center border border-cyan-950">
              <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[8px] font-cyber font-bold tracking-wider">05-20 周二</span>
              <text class="text-slate-500 font-cyber font-bold text-[10px]">COMPUTER VISION</text>
            </div>
            <div>
              <h4 class="text-xs font-bold text-slate-200">AI视觉技术分享</h4>
              <p class="text-[10px] text-slate-400 mt-1">前沿技术创新与生产应用实践</p>
            </div>
          </div>
          <div class="min-w-[240px] w-[240px] bg-slate-950/40 border border-cyan-500/10 rounded-lg p-3 flex flex-col gap-2 cursor-pointer">
            <div class="relative h-20 w-full rounded bg-slate-900/60 overflow-hidden flex items-center justify-center border border-cyan-950">
              <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[8px] font-cyber font-bold tracking-wider">05-21 周三</span>
              <text class="text-slate-500 font-cyber font-bold text-[10px]">NEW MATERIALS</text>
            </div>
            <div>
              <h4 class="text-xs font-bold text-slate-200">新材料实验交流</h4>
              <p class="text-[10px] text-slate-400 mt-1">多空间高分子硬度实测分析</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAchievementsFooterLeft() {
  renderSubTabFooter('exhibition');
}

function renderSubTabFooter(subTabId) {
  const parent = document.getElementById('footer-left-content');
  if (!parent) return;
  if (subTabId === 'exhibition') {
    parent.innerHTML = `
      <div class="cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col justify-between h-[135px]">
        <div class="flex items-center justify-between border-b border-cyan-950/60 pb-1.5 mb-1.5">
          <h4 class="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
            <i class="fa-solid fa-graduation-cap"></i> 智芯学术共享生态 // 区块链存证平台
          </h4>
          <div class="flex items-center gap-1 text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-cyber">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span> SYNCING ON-CHAIN
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 items-center">
          <div class="text-[10px] space-y-1 text-slate-400 border-r border-cyan-950/60 pr-4">
            <div>区块高度: <span class="font-cyber text-slate-200">#84,209</span></div>
            <div>存证节点数: <span class="font-cyber text-slate-200">12 (广西中心节点)</span></div>
            <div>共识协议: <span class="font-cyber text-slate-200">PoS (Secure-Raft)</span></div>
          </div>
          <div class="overflow-hidden relative h-12 text-[10px] text-slate-400">
            <div class="absolute w-full animate-marquee-vertical flex flex-col gap-1.5">
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:41:05]</span> TX 0x4f8e...7a3d: 软著《智能室温控系统》通过区块链确权存证</div>
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:39:12]</span> TX 0xa2c9...1f4e: 论文《多模态感知系统》获得期刊收录并上链存证</div>
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:35:48]</span> TX 0x7d1f...9b2c: 专利《环境感知方法》进入审查阶段凭证已存入节点 #02</div>
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:32:10]</span> TX 0x8b3c...5e1a: 广西"互联网+"银奖获奖证书通过节点 #01 确权校验完成</div>
              <!-- Repeat for seamless scrolling -->
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:41:05]</span> TX 0x4f8e...7a3d: 软著《智能室温控系统》通过区块链确权存证</div>
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:39:12]</span> TX 0xa2c9...1f4e: 论文《多模态感知系统》获得期刊收录并上链存证</div>
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:35:48]</span> TX 0x7d1f...9b2c: 专利《环境感知方法》进入审查阶段凭证已存入节点 #02</div>
              <div class="truncate"><span class="text-cyan-400 font-cyber">[09:32:10]</span> TX 0x8b3c...5e1a: 广西"互联网+"银奖获奖证书通过节点 #01 确权校验完成</div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (subTabId === 'papers') {
    parent.innerHTML = `
      <div class="cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col justify-between h-[135px]">
        <div class="flex items-center justify-between border-b border-cyan-950/60 pb-1.5 mb-1.5">
          <h4 class="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
            <i class="fa-solid fa-square-poll-vertical"></i> 学术影响力与引用频次追踪
          </h4>
          <span class="text-[8px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded font-cyber">METRICS TRACKER</span>
        </div>
        <div class="grid grid-cols-4 gap-2 text-center">
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-[9px] text-slate-400 block">谷歌学术被引</span>
            <span class="text-base font-bold font-cyber text-slate-200">1,420</span>
          </div>
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-[9px] text-slate-400 block">H-Index</span>
            <span class="text-base font-bold font-cyber text-cyan-400">26</span>
          </div>
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-[9px] text-slate-400 block">SCI一区论文</span>
            <span class="text-base font-bold font-cyber text-emerald-400">2 篇</span>
          </div>
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-[9px] text-slate-400 block">i10-Index</span>
            <span class="text-base font-bold font-cyber text-purple-400">38</span>
          </div>
        </div>
      </div>
    `;
  } else if (subTabId === 'patents') {
    parent.innerHTML = `
      <div class="cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col justify-between h-[135px]">
        <div class="flex items-center justify-between border-b border-cyan-950/60 pb-1.5 mb-1.5">
          <h4 class="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
            <i class="fa-solid fa-handshake"></i> 知识产权转化与产业孵化进度
          </h4>
          <span class="text-[8px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-cyber">CONVERSION HUB</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div class="grid grid-cols-2 gap-2 text-center">
            <div class="bg-slate-900/60 p-1 rounded border border-cyan-950/40">
              <span class="text-[8px] text-slate-400 block">已转化专利</span>
              <span class="text-sm font-bold font-cyber text-slate-200">4 项</span>
            </div>
            <div class="bg-slate-900/60 p-1 rounded border border-cyan-950/40">
              <span class="text-[8px] text-slate-400 block">转化累计收益</span>
              <span class="text-sm font-bold font-cyber text-amber-400">120.0万</span>
            </div>
          </div>
          <div class="text-[10px] text-slate-400 space-y-1 bg-amber-500/5 border border-amber-500/15 p-2 rounded">
            <div class="flex items-center gap-1.5 text-amber-400 font-semibold text-[8px]">
              <i class="fa-solid fa-triangle-exclamation"></i> 事务提醒:
            </div>
            <p class="leading-relaxed text-slate-300 text-[9px]">
              共有 <span class="text-cyan-400 font-cyber font-bold">2</span> 项发明专利已进入审查答辩阶段，平均答辩时限剩余 18 天，请项目负责人密切配合审查员进行文书修回。
            </p>
          </div>
        </div>
      </div>
    `;
  } else if (subTabId === 'competitions') {
    parent.innerHTML = `
      <div class="cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col justify-between h-[135px]">
        <div class="flex items-center justify-between border-b border-cyan-950/60 pb-1.5 mb-1.5">
          <h4 class="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
            <i class="fa-solid fa-award"></i> 广西赛区与全国创新成果孵化指标
          </h4>
          <span class="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-cyber">INCUBATION DATA</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center text-[10px]">
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-slate-400 block text-[8px]">优秀指导教师</span>
            <span class="text-sm font-bold text-slate-200 mt-0.5 block">8 人次</span>
            <span class="text-[8px] text-cyan-400">广西骨干基金推荐</span>
          </div>
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-slate-400 block text-[8px]">团队孵化率</span>
            <span class="text-sm font-bold text-slate-200 mt-0.5 block">15.6%</span>
            <span class="text-[8px] text-emerald-400">已立项省级/国家级</span>
          </div>
          <div class="bg-slate-900/60 p-1.5 rounded border border-cyan-950/50">
            <span class="text-slate-400 block text-[8px]">毕业生本省就业</span>
            <span class="text-sm font-bold text-slate-200 mt-0.5 block">45.0%</span>
            <span class="text-[8px] text-purple-400">数字广西骨干企业</span>
          </div>
        </div>
      </div>
    `;
  } else if (subTabId === 'projects') {
    parent.innerHTML = `
      <div class="cyber-glow-border bg-cyberCard rounded-xl p-4 flex flex-col justify-between h-[135px]">
        <div class="flex items-center justify-between border-b border-cyan-950/60 pb-1.5 mb-1.5">
          <h4 class="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
            <i class="fa-solid fa-server"></i> 智慧实验室硬件与算力配额控制台
          </h4>
          <span class="text-[8px] bg-purple-500/10 text-purple-400 px-1.5 py-0.5 rounded font-cyber">COMPUTE INFRA</span>
        </div>
        <div class="grid grid-cols-4 gap-2 text-center">
          <div class="bg-slate-900/60 p-1 rounded border border-cyan-950/40">
            <span class="text-[8px] text-slate-400 block">CPU 占用率</span>
            <span class="text-xs font-bold font-cyber text-slate-200">68.2%</span>
            <div class="w-full bg-slate-950 h-1 rounded-full mt-1 overflow-hidden">
              <div class="bg-cyan-400 h-full" style="width: 68%"></div>
            </div>
          </div>
          <div class="bg-slate-900/60 p-1 rounded border border-cyan-950/40">
            <span class="text-[8px] text-slate-400 block">GPU (A100) 算力</span>
            <span class="text-xs font-bold font-cyber text-purple-400">84.5%</span>
            <div class="w-full bg-slate-950 h-1 rounded-full mt-1 overflow-hidden">
              <div class="bg-purple-500 h-full" style="width: 84%"></div>
            </div>
          </div>
          <div class="bg-slate-900/60 p-1 rounded border border-cyan-950/40">
            <span class="text-[8px] text-slate-400 block">分布式存储</span>
            <span class="text-xs font-bold font-cyber text-slate-200">240T/500T</span>
            <div class="w-full bg-slate-950 h-1 rounded-full mt-1 overflow-hidden">
              <div class="bg-slate-400 h-full" style="width: 48%"></div>
            </div>
          </div>
          <div class="bg-slate-900/60 p-1 rounded border border-cyan-950/40">
            <span class="text-[8px] text-slate-400 block">边缘网关状态</span>
            <span class="text-xs font-bold font-cyber text-emerald-400">4 / 4 在线</span>
            <div class="w-full bg-slate-950 h-1 rounded-full mt-1 overflow-hidden">
              <div class="bg-emerald-400 h-full" style="width: 100%"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

// ================= DYNAMIC CAROUSEL CONTROLLER =================
let carouselOffset = 0;
const cardWidth = 256; 

function scrollActivities(dir) {
  const carousel = document.getElementById('activity-carousel');
  if (!carousel) return;
  if (dir === 'right') {
    carouselOffset = Math.max(carouselOffset - cardWidth, -cardWidth);
  } else {
    carouselOffset = Math.min(carouselOffset + cardWidth, 0);
  }
  carousel.style.transform = `translateX(${carouselOffset}px)`;
}
