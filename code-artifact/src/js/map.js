// ================= MAP INTERACTION =================
const roomPhysicalSpecs = {
  '310': { name: '310 智能实验室', devices: ['310-screen', '310-robot', '310-camera', '310-printer'] },
  '401': { name: '401 多功能会议室', devices: ['401-screen', '401-terminal', '401-camera'] },
  '913': { name: '913 协同会议室', devices: ['913-screen', '913-terminal', '913-camera'] }
};

function initInteractiveMap() {
  const popup = document.getElementById('room-detail-popup');
  const popupTitle = document.getElementById('popup-title');
  const popupContent = document.getElementById('popup-content');

  ['310', '401', '913'].forEach(roomId => {
    const el = document.getElementById(`map-room-${roomId}`);
    if (!el) return;

    el.addEventListener('mouseenter', () => {
      const spec = roomPhysicalSpecs[roomId];
      popupTitle.innerHTML = `
        <span>${spec.name}</span>
        <span class="text-[8px] bg-cyan-500/15 text-cyan-400 px-1 rounded font-cyber">ROOM ${roomId}</span>
      `;
      
      popupContent.innerHTML = spec.devices.map(devId => {
        const dev = deviceTwinState[devId];
        let dot = '';
        if (dev.status === '在线') dot = 'bg-emerald-500';
        else if (dev.status === '使用中') dot = 'bg-amber-500';
        else if (dev.status === '空闲') dot = 'bg-cyan-400';
        else dot = 'bg-slate-500';

        return `
          <div class="flex items-center justify-between">
            <span class="text-slate-400 font-medium">${dev.name.replace('工业级','')}</span>
            <span class="flex items-center gap-1.5 ${dev.colorClass} font-bold text-[9px]">
              <span class="w-1.5 h-1.5 rounded-full ${dot}"></span> ${dev.status}
            </span>
          </div>
        `;
      }).join('');

      popup.style.opacity = '1';
      popup.style.pointerEvents = 'auto';
    });

    el.addEventListener('mouseleave', () => {
      popup.style.opacity = '0';
      popup.style.pointerEvents = 'none';
    });
  });
}

let zoomLevel = 1;
function mapZoom(dir) {
  const svg = document.querySelector('#blueprint-container svg');
  if (!svg) return;
  if (dir === 'in') {
    zoomLevel = Math.min(zoomLevel + 0.15, 1.6);
  } else {
    zoomLevel = Math.max(zoomLevel - 0.15, 0.7);
  }
  svg.style.transform = `scale(${zoomLevel})`;
  svg.style.transition = 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)';
}

function toggleFullScreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => {
      alertModal(`全屏模式开启失败: ${err.message}`);
    });
  } else {
    document.exitFullscreen();
  }
}
