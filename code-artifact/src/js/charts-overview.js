// ================= SWEEPER CHART BUILDER (OVERVIEW) =================
function drawOverviewCharts() {
  const canvas1 = document.getElementById('overviewAchievementsChart');
  if (!canvas1) return;
  const overBarCtx = canvas1.getContext('2d');
  const cyanGradient = overBarCtx.createLinearGradient(0, 0, 0, 120);
  cyanGradient.addColorStop(0, 'rgba(0, 240, 255, 0.85)');
  cyanGradient.addColorStop(1, 'rgba(0, 240, 255, 0.05)');

  chartInstances['overBar'] = new Chart(overBarCtx, {
    type: 'bar',
    data: {
      labels: ['12月', '1月', '2月', '3月', '4月', '5月'],
      datasets: [{
        data: [32, 45, 51, 68, 74, 86],
        backgroundColor: cyanGradient,
        borderColor: '#00f0ff',
        borderWidth: 1.5,
        borderRadius: 4,
        barPercentage: 0.5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: 'rgba(148, 163, 184, 0.75)', font: { size: 9, weight: 'bold' } } },
        y: { grid: { color: 'rgba(14, 165, 233, 0.08)' }, ticks: { color: 'rgba(148, 163, 184, 0.75)', font: { size: 9, weight: 'bold' } } }
      }
    },
    plugins: [{
      id: 'overviewValOnTop',
      afterDatasetsDraw: function(chart) {
        const ctx = chart.ctx;
        chart.data.datasets.forEach(function(dataset, i) {
          const meta = chart.getDatasetMeta(i);
          meta.data.forEach(function(bar, index) {
            const data = dataset.data[index];
            ctx.fillStyle = '#00f0ff';
            ctx.font = 'bold 9px Orbitron';
            ctx.textBaseline = 'bottom';
            ctx.fillText(data, bar.x - 6, bar.y - 4);
          });
        });
      }
    }]
  });

  const canvas2 = document.getElementById('overviewSpaceUsageChart');
  if (!canvas2) return;
  const overDonutCtx = canvas2.getContext('2d');
  chartInstances['overDonut'] = new Chart(overDonutCtx, {
    type: 'doughnut',
    data: {
      labels: ['310实验室', '401会议室', '913会议室'],
      datasets: [{
        data: [53, 30, 17],
        backgroundColor: ['#00f0ff', '#10b981', '#a855f7'],
        borderWidth: 0,
        hoverOffset: 6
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
