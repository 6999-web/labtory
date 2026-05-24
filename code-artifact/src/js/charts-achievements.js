// ================= SUB TABS ROUTER (ACHIEVEMENTS) =================
async function switchSubTab(subTabId) {
  const btns = document.querySelectorAll('.subtab-btn');
  btns.forEach(btn => btn.className = "subtab-btn px-4 py-1 text-xs font-semibold rounded transition-all border border-transparent text-slate-400 hover:text-cyan-300");
  
  const activeBtn = document.getElementById(`subtab-${subTabId}`);
  if (activeBtn) {
    activeBtn.className = "subtab-btn px-4 py-1 text-xs font-semibold rounded transition-all border border-cyan-400/40 text-cyan-300 bg-cyan-950/40 shadow-[0_0_8px_rgba(0,240,255,0.15)]";
  }

  const views = document.querySelectorAll('.sub-view-section');
  views.forEach(v => v.classList.add('hidden'));

  destroyAllCharts();

  const targetView = document.getElementById(`view-${subTabId}`);
  if (targetView) targetView.classList.remove('hidden');

  if (window.LabAPI?.refreshAchievementsSubTab) {
    try {
      await window.LabAPI.refreshAchievementsSubTab(subTabId);
    } catch (e) {
      renderSubTabFooter(subTabId);
    }
  } else {
    renderSubTabFooter(subTabId);
  }

  if (subTabId === 'exhibition') {
    drawExhibitionCharts();
  } else if (subTabId === 'papers') {
    drawPapersCharts();
    renderAllTables();
  } else if (subTabId === 'patents') {
    drawPatentsCharts();
    renderAllTables();
  } else if (subTabId === 'competitions') {
    drawCompetitionsCharts();
    renderAllTables();
    selectCompetition(activeComp.id);
  } else if (subTabId === 'projects') {
    drawProjectsCharts();
    renderAllTables();
    selectProject(activeProject.id); // Initialize first active project metrics
  }
}

function destroyAllCharts() {
  for (const [key, chart] of Object.entries(chartInstances)) {
    if (chart) chart.destroy();
  }
  chartInstances = {};
}

// ================= REDRAW CHART ROUTINES =================
function drawExhibitionCharts() {
  const canvas1 = document.getElementById('exhListDonutChart');
  if (canvas1) {
    const dCtx = canvas1.getContext('2d');
    chartInstances['exhDonut'] = new Chart(dCtx, {
      type: 'doughnut',
      data: {
        labels: ['论文成果', '专利软著', '竞赛获奖', '项目成果'],
        datasets: [{
          data: [468, 362, 246, 280],
          backgroundColor: ['#00f0ff', '#00ff66', '#ff9d00', '#a855f7'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '74%',
        plugins: { legend: { display: false } }
      }
    });
  }

  const canvas2 = document.getElementById('exhListLineChart');
  if (canvas2) {
    const lCtx = canvas2.getContext('2d');
    chartInstances['exhLine'] = new Chart(lCtx, {
      type: 'line',
      data: {
        labels: ['12月', '1月', '2月', '3月', '4月', '5月'],
        datasets: [
          { label: '论文成果', data: [310, 340, 380, 410, 440, 468], borderColor: '#00f0ff', borderWidth: 2, tension: 0.35, pointRadius: 1 },
          { label: '专利软著', data: [220, 240, 280, 310, 330, 362], borderColor: '#00ff66', borderWidth: 2, tension: 0.35, pointRadius: 1 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(148, 163, 184, 0.7)', font: { size: 9 } } },
          y: { grid: { color: 'rgba(14, 165, 233, 0.05)' }, ticks: { color: 'rgba(148, 163, 184, 0.7)', font: { size: 9 } } }
        }
      }
    });
  }
}

function drawPapersCharts() {
  const canvas = document.getElementById('paperGradeChart');
  if (!canvas) return;
  const gCtx = canvas.getContext('2d');
  chartInstances['paperGrade'] = new Chart(gCtx, {
    type: 'doughnut',
    data: {
      labels: ['SCI论文', 'EI论文', '中文核心', '会议论文'],
      datasets: [{
        data: [6, 5, 3, 2],
        backgroundColor: ['#00f0ff', '#3b82f6', '#ff9d00', '#a855f7'],
        borderWidth: 0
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

function drawPatentsCharts() {
  const canvas = document.getElementById('ipTypeChart');
  if (!canvas) return;
  const tCtx = canvas.getContext('2d');
  chartInstances['ipType'] = new Chart(tCtx, {
    type: 'doughnut',
    data: {
      labels: ['软件著作权', '发明专利', '实用新型'],
      datasets: [{
        data: [11, 3, 2],
        backgroundColor: ['#a855f7', '#00f0ff', '#10b981'],
        borderWidth: 0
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

function drawCompetitionsCharts() {
  const canvas = document.getElementById('compGradeChart');
  if (!canvas) return;
  const gCtx = canvas.getContext('2d');
  chartInstances['compGrade'] = new Chart(gCtx, {
    type: 'doughnut',
    data: {
      labels: ['国家级', '省级', '校级'],
      datasets: [{
        data: [18, 31, 40],
        backgroundColor: ['#ff9d00', '#3b82f6', '#64748b'],
        borderWidth: 0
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

// ================= NEW PROJECTS TAB CHARTS =================
function drawProjectsCharts() {
  const canvas1 = document.getElementById('projTypeChart');
  if (canvas1) {
    const tCtx = canvas1.getContext('2d');
    chartInstances['projType'] = new Chart(tCtx, {
      type: 'doughnut',
      data: {
        labels: ['自研项目', '省部级课题', '国家级课题', '企业横向'],
        datasets: [{
          data: [10, 34, 12, 48],
          backgroundColor: ['#64748b', '#a855f7', '#ff9d00', '#00f0ff'],
          borderWidth: 0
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

  const canvas2 = document.getElementById('projStatusChart');
  if (canvas2) {
    const sCtx = canvas2.getContext('2d');
    chartInstances['projStatus'] = new Chart(sCtx, {
      type: 'bar',
      data: {
        labels: ['前期准备', '系统研发', '多维联调', '成果交付'],
        datasets: [{
          data: [4, 15, 8, 26],
          backgroundColor: ['#64748b', '#3b82f6', '#00f0ff', '#00ff66'],
          borderRadius: 3,
          barPercentage: 0.65
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(14,165,233,0.05)' }, ticks: { color: 'rgba(148, 163, 184, 0.75)', font: { size: 8 } } },
          y: { grid: { display: false }, ticks: { color: 'rgba(148, 163, 184, 0.75)', font: { size: 8 } } }
        }
      }
    });
  }
}
